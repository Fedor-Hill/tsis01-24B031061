import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import test from "node:test";

const ROOT_DIR = path.resolve(import.meta.dirname, "..");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf"
};

function startStaticServer() {
  const notFoundPaths = [];
  const server = http.createServer((req, res) => {
    const reqPath = (req.url || "/").split("?")[0];
    const relPath = reqPath === "/" ? "index.html" : decodeURIComponent(reqPath.replace(/^\/+/, ""));
    const fullPath = path.resolve(ROOT_DIR, relPath);

    if (!fullPath.startsWith(ROOT_DIR) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
      notFoundPaths.push(reqPath);
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not Found");
      return;
    }

    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    fs.createReadStream(fullPath).pipe(res);
  });

  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}`, notFoundPaths });
    });
  });
}

async function launchBrowser() {
  const userDataDir = fs.mkdtempSync("/tmp/chromium-portfolio-test-");
  const proc = spawn(
    "chromium",
    [
      "--headless",
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-gpu",
      "--remote-debugging-port=0",
      `--user-data-dir=${userDataDir}`,
      "about:blank"
    ],
    {
      env: {
        ...process.env,
        XDG_CONFIG_HOME: "/tmp/xdg-cfg",
        XDG_CACHE_HOME: "/tmp/xdg-cache"
      },
      stdio: ["ignore", "pipe", "pipe"]
    }
  );

  const wsUrl = await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error("Timed out waiting for Chromium DevTools WS URL")), 10000);
    let stderrBuf = "";
    proc.stderr.on("data", (chunk) => {
      stderrBuf += chunk.toString();
      const match = stderrBuf.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (match) {
        clearTimeout(timeout);
        resolve(match[1]);
      }
    });
    proc.on("exit", (code) => {
      clearTimeout(timeout);
      reject(new Error(`Chromium exited early (${code}): ${stderrBuf}`));
    });
  });

  const listRes = await fetch(wsUrl.replace(/^ws:/, "http:").replace(/\/devtools\/browser\/.*/, "/json/list"));
  const targets = await listRes.json();
  const pageTarget = targets.find((t) => t.type === "page") || targets[0];
  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);

  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve);
    ws.addEventListener("error", reject);
  });

  let nextId = 1;
  const pending = new Map();
  const events = [];

  ws.addEventListener("message", (evt) => {
    const msg = JSON.parse(evt.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    } else if (msg.method) {
      events.push(msg);
    }
  });

  function send(method, params = {}) {
    const id = nextId++;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async function evaluate(expression) {
    const res = await send("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    if (res.exceptionDetails) {
      throw new Error(res.exceptionDetails.text || JSON.stringify(res.exceptionDetails));
    }
    return res.result ? res.result.value : undefined;
  }

  async function setViewport(width, height) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: width < 768
    });
  }

  async function navigate(url) {
    await send("Page.navigate", { url });
    await new Promise((r) => setTimeout(r, 450));
  }

  await send("Page.enable");
  await send("Runtime.enable");
  await send("Network.enable");

  return {
    send,
    evaluate,
    setViewport,
    navigate,
    events,
    async close() {
      ws.close();
      proc.kill("SIGTERM");
      fs.rmSync(userDataDir, { recursive: true, force: true });
    }
  };
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

let ctx;

test.before(async () => {
  const srv = await startStaticServer();
  const browser = await launchBrowser();
  await browser.setViewport(1440, 900);
  await browser.navigate(srv.url);
  ctx = { ...srv, browser };
});

test.after(async () => {
  if (ctx) {
    await ctx.browser.close();
    ctx.server.close();
  }
});

test("TC-01: Tile-to-page navigation and Go Back Home on Desktop & Mobile", async () => {
  const { browser, url } = ctx;
  await browser.setViewport(1440, 900);
  await browser.navigate(url);

  const initial = await browser.evaluate(`({
    hash: location.hash,
    startHidden: document.getElementById('start-view').hidden,
    sectionHidden: document.getElementById('section-view').hidden
  })`);
  assert.equal(initial.startHidden, false);
  assert.equal(initial.sectionHidden, true);

  const sectionsToTest = [
    "about",
    "plans",
    "education",
    "subjects",
    "projects",
    "achievements",
    "craft",
    "contact",
    "activities"
  ];

  for (const sec of sectionsToTest) {
    await browser.evaluate(`document.querySelector('button[data-section="${sec}"]').click()`);
    await sleep(150);
    const state = await browser.evaluate(`({
      hash: location.hash,
      startHidden: document.getElementById('start-view').hidden,
      sectionHidden: document.getElementById('section-view').hidden,
      headerTitle: document.getElementById('header-section-title').textContent.trim(),
      backHidden: document.getElementById('back-home-btn').hidden
    })`);
    assert.equal(state.hash, `#${sec}`, `Expected hash #${sec}, got ${state.hash}`);
    assert.equal(state.startHidden, true, `#start-view should be hidden on #${sec}`);
    assert.equal(state.sectionHidden, false, `#section-view should be visible on #${sec}`);
    assert.ok(state.headerTitle.length > 0, `Header title should be populated on #${sec}`);
    assert.equal(state.backHidden, false, `Back button should be visible on #${sec}`);

    await browser.evaluate(`document.getElementById('back-home-btn').click()`);
    await sleep(150);
    const homeState = await browser.evaluate(`({
      hash: location.hash,
      startHidden: document.getElementById('start-view').hidden,
      sectionHidden: document.getElementById('section-view').hidden
    })`);
    assert.equal(homeState.hash, "#home");
    assert.equal(homeState.startHidden, false);
    assert.equal(homeState.sectionHidden, true);
  }

  // Avatar trigger
  await browser.evaluate(`document.getElementById('avatar-home-trigger').click()`);
  await sleep(150);
  assert.equal(await browser.evaluate(`location.hash`), "#about");
  await browser.evaluate(`document.getElementById('back-home-btn').click()`);
  await sleep(150);

  // Mobile viewport tile click
  await browser.setViewport(390, 844);
  await browser.evaluate(`document.querySelector('button[data-section="education"]').click()`);
  await sleep(150);
  assert.equal(await browser.evaluate(`location.hash`), "#education");
  assert.equal(await browser.evaluate(`document.getElementById('section-view').hidden`), false);
  await browser.evaluate(`document.getElementById('back-home-btn').click()`);
  await sleep(150);
  await browser.setViewport(1440, 900);
});

test("TC-02: Multilingual switching (kk, ru, en, es) updates UI, lang, title, and preserves section", async () => {
  const { browser } = ctx;
  await browser.evaluate(`document.querySelector('button[data-section="about"]').click()`);
  await sleep(150);

  const titles = {};
  for (const lang of ["kk", "ru", "es", "en"]) {
    await browser.evaluate(`document.querySelector('.lang-btn[data-lang="${lang}"]').click()`);
    await sleep(100);
    const info = await browser.evaluate(`({
      htmlLang: document.documentElement.lang,
      title: document.title,
      hash: location.hash,
      pressed: document.querySelector('.lang-btn[data-lang="${lang}"]').getAttribute('aria-pressed'),
      backText: document.getElementById('back-home-btn').textContent.trim()
    })`);
    assert.equal(info.htmlLang, lang);
    assert.equal(info.pressed, "true");
    assert.equal(info.hash, "#about");
    assert.ok(info.title.length > 0);
    assert.ok(info.backText.length > 0);
    titles[lang] = info.title;
  }

  assert.equal(new Set(Object.values(titles)).size, 4, "Each language should produce a distinct localized title");
  await browser.evaluate(`document.getElementById('back-home-btn').click()`);
  await sleep(150);
});

test("TC-03: Education & Completed Subjects render accurately without grades/private docs", async () => {
  const { browser } = ctx;
  await browser.evaluate(`document.querySelector('button[data-section="education"]').click()`);
  await sleep(150);
  const eduText = await browser.evaluate(`document.getElementById('section-shell').innerText`);
  assert.match(eduText, /KBTU/i);

  await browser.evaluate(`document.querySelector('button[data-section="subjects"]').click()`);
  await sleep(150);
  const subjText = await browser.evaluate(`document.getElementById('section-shell').innerText`);
  assert.match(subjText, /Web/i);
  assert.match(subjText, /Calculus/i);
  assert.doesNotMatch(subjText, /\bGPA\b|\btranscript\b/i);

  await browser.evaluate(`document.getElementById('back-home-btn').click()`);
  await sleep(150);
});

test("TC-04: Achievements, Activities, Projects & Live Tiles render accurately", async () => {
  const { browser } = ctx;
  const slideCounts = await browser.evaluate(`
    Array.from(document.querySelectorAll('[data-live-tile]')).map(el => ({
      key: el.getAttribute('data-live-tile'),
      slides: el.querySelectorAll('.tile-live-slide').length
    }))
  `);
  assert.equal(slideCounts.length, 4);
  for (const item of slideCounts) {
    assert.ok(item.slides >= 1, `Live tile ${item.key} should have at least 1 slide`);
  }

  await browser.evaluate(`document.querySelector('button[data-section="achievements"]').click()`);
  await sleep(150);
  const achText = await browser.evaluate(`document.getElementById('section-shell').innerText`);
  assert.match(achText, /Samsung Innovation Campus/i);
  assert.match(achText, /Huawei|Red Hat/i);

  await browser.evaluate(`document.querySelector('button[data-section="activities"]').click()`);
  await sleep(150);
  const actText = await browser.evaluate(`document.getElementById('section-shell').innerText`);
  assert.match(actText, /Wayland|GTK4|Papercraft/i);

  await browser.evaluate(`document.querySelector('button[data-section="projects"]').click()`);
  await sleep(150);
  const projText = await browser.evaluate(`document.getElementById('section-shell').innerText`);
  assert.ok(projText.length > 50);

  await browser.evaluate(`document.getElementById('back-home-btn').click()`);
  await sleep(150);
});

test("TC-05: Future Plans, Contact & Privacy", async () => {
  const { browser } = ctx;
  await browser.evaluate(`document.querySelector('button[data-section="plans"]').click()`);
  await sleep(150);
  const plansText = await browser.evaluate(`document.getElementById('section-shell').innerText`);
  assert.match(plansText, /internship/i);
  assert.match(plansText, /electronics/i);

  await browser.evaluate(`document.querySelector('button[data-section="contact"]').click()`);
  await sleep(150);
  const contactText = await browser.evaluate(`document.getElementById('section-shell').innerText`);
  assert.match(contactText, /fedor\.hill69@gmail\.com/);

  await browser.evaluate(`document.getElementById('back-home-btn').click()`);
  await sleep(150);
});

test("TC-06: Relative asset paths, zero 404s, loaded images & safe external links", async () => {
  const { browser, notFoundPaths } = ctx;
  assert.deepEqual(notFoundPaths, [], `Unexpected 404 requests: ${notFoundPaths.join(", ")}`);

  const imgStatus = await browser.evaluate(`
    Array.from(document.querySelectorAll('img')).map(img => ({
      src: img.getAttribute('src'),
      complete: img.complete,
      naturalWidth: img.naturalWidth
    }))
  `);
  for (const img of imgStatus) {
    assert.ok(!img.src.startsWith("/"), `Image src must be relative: ${img.src}`);
    assert.equal(img.complete, true, `Image did not finish loading: ${img.src}`);
    assert.ok(img.naturalWidth > 0, `Image broken: ${img.src}`);
  }

  const unsafeLinks = await browser.evaluate(`
    Array.from(document.querySelectorAll('a[target="_blank"]'))
      .filter(a => !(a.getAttribute('rel') || '').includes('noopener'))
      .map(a => a.href)
  `);
  assert.deepEqual(unsafeLinks, [], "All target=_blank links must include rel=noopener");

  // Verify wallpaper exists at exact case-sensitive path referenced in css/styles.css
  const css = fs.readFileSync(path.join(ROOT_DIR, "css/styles.css"), "utf8");
  const urlMatches = [...css.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map((m) => m[1]);
  for (const rel of urlMatches) {
    if (rel.startsWith("data:")) continue;
    assert.ok(!rel.startsWith("/"), `CSS url() must be relative: ${rel}`);
    const resolved = path.resolve(ROOT_DIR, "css", rel);
    assert.ok(fs.existsSync(resolved), `Missing CSS asset: ${resolved}`);
  }
});

test("TC-07: Interactive controls (theme toggle, copy button, zero console/page errors)", async () => {
  const { browser } = ctx;
  const beforeTheme = await browser.evaluate(`document.documentElement.getAttribute('data-theme') || 'dark'`);
  await browser.evaluate(`document.getElementById('theme-toggle-btn').click()`);
  await sleep(50);
  const afterTheme = await browser.evaluate(`document.documentElement.getAttribute('data-theme') || 'dark'`);
  assert.notEqual(afterTheme, beforeTheme);
  // Restore
  await browser.evaluate(`document.getElementById('theme-toggle-btn').click()`);
  await sleep(50);

  const pageErrors = browser.events.filter(
    (e) =>
      e.method === "Runtime.exceptionThrown" ||
      (e.method === "Runtime.consoleAPICalled" && e.params?.type === "error")
  );
  assert.deepEqual(pageErrors, [], "Expected zero console/runtime errors");
});

test("TC-08: Responsive layouts (Desktop 1440x900 & Mobile 390x844) have no horizontal overflow", async () => {
  const { browser } = ctx;
  for (const [w, h] of [
    [1440, 900],
    [390, 844]
  ]) {
    await browser.setViewport(w, h);
    await sleep(150);
    const overflowStart = await browser.evaluate(
      `document.documentElement.scrollWidth > window.innerWidth`
    );
    assert.equal(overflowStart, false, `Horizontal overflow on start-view at ${w}x${h}`);

    await browser.evaluate(`document.querySelector('button[data-section="about"]').click()`);
    await sleep(150);
    const overflowSection = await browser.evaluate(
      `document.documentElement.scrollWidth > window.innerWidth`
    );
    assert.equal(overflowSection, false, `Horizontal overflow on section-view at ${w}x${h}`);
    await browser.evaluate(`document.getElementById('back-home-btn').click()`);
    await sleep(150);
  }
  await browser.setViewport(1440, 900);
});

test("TC-09: Privacy & Security audit (localStorage & source files)", async () => {
  const { browser } = ctx;
  const storageKeys = await browser.evaluate(`Object.keys(localStorage)`);
  for (const k of storageKeys) {
    assert.ok(["fedor_hill_lang", "portfolio_theme"].includes(k), `Unexpected localStorage key: ${k}`);
  }

  const filesToScan = ["index.html", "js/app.js", "js/content.js", "js/i18n.js", "css/styles.css"];
  const secretRegex = /(BEGIN (RSA|OPENSSH|EC) PRIVATE KEY|ghp_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16})/;
  for (const f of filesToScan) {
    const content = fs.readFileSync(path.join(ROOT_DIR, f), "utf8");
    assert.doesNotMatch(content, secretRegex, `Potential secret found in ${f}`);
  }
});

test("TC-10: Accessibility & Reduced Motion guards", async () => {
  const { browser } = ctx;
  const css = fs.readFileSync(path.join(ROOT_DIR, "css/styles.css"), "utf8");
  assert.match(css, /prefers-reduced-motion:\s*reduce/);

  const missingAlt = await browser.evaluate(`
    Array.from(document.querySelectorAll('img')).filter(i => !i.hasAttribute('alt')).length
  `);
  assert.equal(missingAlt, 0, "All images must have alt attributes");

  // Escape key returns to #home from an open section
  await browser.evaluate(`document.querySelector('button[data-section="about"]').click()`);
  await sleep(150);
  await browser.evaluate(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))`);
  await sleep(150);
  assert.equal(await browser.evaluate(`location.hash`), "#home");
});

test("TC-12 (Local): Invalid hash route falls back gracefully to #home", async () => {
  const { browser, url } = ctx;
  await browser.navigate(`${url}/#invalid-route-xyz`);
  await sleep(250);
  const state = await browser.evaluate(`({
    hash: location.hash,
    startHidden: document.getElementById('start-view').hidden
  })`);
  assert.equal(state.hash, "#home");
  assert.equal(state.startHidden, false);
});
