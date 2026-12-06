(function (global) {
  "use strict";

  const SECTION_ORDER = [
    "about",
    "education",
    "subjects",
    "achievements",
    "activities",
    "craft",
    "projects",
    "plans",
    "contact"
  ];

  const SECTIONS = {
    about: {
      en: {
        kicker: "Profile & Interests",
        title: "About Me",
        lead:
          "Hi, I am Fedor Hill — a 3rd-year Bachelor student in Computer Systems and Software at KBTU. I focus on GNU/Linux systems, infrastructure automation, and reliable software, while balancing technical work with creative hands-on hobbies.",
        cards: [
          {
            badge: "Technical Focus",
            title: "Core Interests",
            text:
              "I enjoy understanding how operating systems and networks work under the hood and keeping environments clean, reproducible, and maintainable.",
            pills: ["System Administration", "DevOps", "GNU/Linux", "GTK4 / Wayland", "Web Fundamentals"]
          },
          {
            badge: "Personal Side",
            badgeVariant: "rose",
            title: "Creative & Everyday Interests",
            text:
              "Outside technical coursework, I unwind by reading manga, watching anime, following developer communities, and building detailed anime papercraft figures.",
            pills: ["Anime & Manga", "Papercraft", "Desktop Customization", "Hardware Curiosity"]
          },
          {
            full: true,
            badge: "For Recruiters & Instructors",
            title: "How I Approach Learning",
            items: [
              "Hands-on experimentation with Linux distributions, Wayland compositors/toolkits, and system configuration.",
              "Structured training reinforced by vendor-recognized programs from Samsung Innovation Campus and Huawei.",
              "Clear separation between public portfolio evidence and private academic or personal records."
            ]
          }
        ]
      },
      ru: {
        kicker: "Профиль и интересы",
        title: "Обо мне",
        lead:
          "Привет! Я Fedor Hill — студент 3 курса бакалавриата по специальности «Вычислительная техника и программное обеспечение» (ВТиПО) в КБТУ. Развиваюсь в направлении GNU/Linux, системного администрирования и DevOps, а в свободное время увлекаюсь аниме, мангой и паперкрафтом.",
        cards: [
          {
            badge: "Технический фокус",
            title: "Основные интересы",
            text:
              "Мне интересно разбираться в том, как устроены операционные системы и сети изнутри, а также поддерживать инфраструктуру в аккуратном и воспроизводимом состоянии.",
            pills: ["Системное администрирование", "DevOps", "GNU/Linux", "GTK4 / Wayland", "Веб-основы"]
          },
          {
            badge: "Личное",
            badgeVariant: "rose",
            title: "Творческие увлечения",
            text:
              "Помимо учёбы я читаю мангу, смотрю аниме, слежу за новостями и сообществами разработчиков, а также собираю детализированные аниме-фигурки из бумаги (паперкрафт).",
            pills: ["Аниме и манга", "Паперкрафт", "Кастомизация Linux", "Интерес к электронике"]
          },
          {
            full: true,
            badge: "Для HR и преподавателей",
            title: "Подход к обучению и практике",
            items: [
              "Практическое изучение дистрибутивов Linux, Wayland и тулкита GTK4 через собственные мини-эксперименты.",
              "Базовая университетская подготовка, дополненная программами Samsung Innovation Campus и Huawei.",
              "Осознанное отношение к приватности: в открытом доступе публикуются только проверенные учебные и технические материалы."
            ]
          }
        ]
      },
      kk: {
        kicker: "Профиль және қызығушылықтар",
        title: "Мен туралы",
        lead:
          "Сәлем! Мен — Fedor Hill, ҚБТУ-дың «Есептеу техникасы және бағдарламалық қамтамасыз ету» (ВТиПО) бағдарламасының 3-курс бакалавриат студентімін. GNU/Linux, жүйелік әкімшілендіру және DevOps бағыттарына қызығамын, сондай-ақ аниме, манга және паперкрафтпен айналысамын.",
        cards: [
          {
            badge: "Техникалық бағыт",
            title: "Негізгі қызығушылықтар",
            text:
              "Операциялық жүйелер мен желілердің ішкі жұмысын түсіну және жүйелік ортаны сенімді әрі ретті күйде ұстау маған ерекше ұнайды.",
            pills: ["Жүйелік әкімшілендіру", "DevOps", "GNU/Linux", "GTK4 / Wayland", "Веб-негіздер"]
          },
          {
            badge: "Жеке қызығушылық",
            badgeVariant: "rose",
            title: "Шығармашылық және хобби",
            text:
              "Оқудан тыс уақытта манга оқып, аниме көремін, IT-қауымдастықтарды бақылаймын және қағаздан аниме мүсіндерін (паперкрафт) құрастырамын.",
            pills: ["Аниме және манга", "Паперкрафт", "Жұмыс үстелін баптау", "Электроникаға қызығушылық"]
          },
          {
            full: true,
            badge: "HR және оқытушылар үшін",
            title: "Оқу мен тәжірибеге көзқарасым",
            items: [
              "Linux дистрибутивтерін, Wayland және GTK4 құралдарын тәжірибе арқылы меңгеру.",
              "Университеттік білімді Samsung Innovation Campus және Huawei оқу бағдарламаларымен толықтыру.",
              "Құпиялылықты сақтау: ашық портфолиода тек тексерілген оқу және техникалық ақпарат жарияланады."
            ]
          }
        ]
      },
      es: {
        kicker: "Perfil e intereses",
        title: "Sobre mí",
        lead:
          "Hola, soy Fedor Hill, estudiante de 3.er año del grado en Sistemas Informáticos y Software en KBTU. Me centro en GNU/Linux, administración de sistemas y DevOps, combinando la práctica técnica con aficiones creativas.",
        cards: [
          {
            badge: "Enfoque técnico",
            title: "Intereses principales",
            text:
              "Disfruto entendiendo cómo funcionan por dentro los sistemas operativos y las redes, manteniendo entornos limpios, reproducibles y fáciles de administrar.",
            pills: ["Administración de Sistemas", "DevOps", "GNU/Linux", "GTK4 / Wayland", "Fundamentos Web"]
          },
          {
            badge: "Lado personal",
            badgeVariant: "rose",
            title: "Aficiones creativas",
            text:
              "Fuera de las asignaturas técnicas leo manga, veo anime, sigo comunidades tecnológicas y construyo figuras detalladas de anime en papercraft.",
            pills: ["Anime y Manga", "Papercraft", "Personalización Linux", "Curiosidad por el hardware"]
          },
          {
            full: true,
            badge: "Para reclutadores y docentes",
            title: "Mi forma de aprender",
            items: [
              "Experimentación práctica con distribuciones Linux, Wayland y herramientas GTK4.",
              "Formación universitaria respaldada por programas reconocidos de Samsung Innovation Campus y Huawei.",
              "Respeto estricto por la privacidad: solo se publica información académica y técnica verificada."
            ]
          }
        ]
      }
    },

    education: {
      en: {
        kicker: "Academic Background",
        title: "Education",
        lead:
          "Formal engineering education focused on computer systems, software foundations, and analytical problem-solving.",
        cards: [
          {
            badge: "Current University",
            title: "KBTU — Computer Systems and Software (ВТиПО)",
            text:
              "3rd-year Bachelor program student building core competence in computing architecture, programming, mathematics, and web technologies.",
            items: [
              "Program: Bachelor in Computer Systems and Software (ВТиПО)",
              "Year of study: 3rd year (undergraduate)",
              "Focus areas: Systems thinking, software engineering fundamentals, and practical labs"
            ]
          },
          {
            badge: "Secondary Foundation",
            title: "High School Education",
            text:
              "Completed secondary education prior to entering university, establishing foundational mathematics, physics, and general study discipline.",
            items: [
              "Completed full high school curriculum prior to KBTU",
              "Privacy boundary: specific school identifiers, schedules, and personal records are intentionally omitted"
            ]
          }
        ]
      },
      ru: {
        kicker: "Академическая подготовка",
        title: "Образование",
        lead:
          "Высшее техническое образование с акцентом на вычислительные системы, основы программной инженерии и математический аппарат.",
        cards: [
          {
            badge: "Текущий вуз",
            title: "КБТУ — Вычислительная техника и программное обеспечение (ВТиПО)",
            text:
              "Студент 3 курса бакалавриата. Изучаю архитектуру компьютерных систем, программирование, математику и веб-технологии.",
            items: [
              "Программа: Бакалавриат, ВТиПО",
              "Текущий этап: 3 курс",
              "Ключевые направления: системное мышление, основы разработки ПО и лабораторная практика"
            ]
          },
          {
            badge: "Базовое образование",
            title: "Средняя школа",
            text:
              "Окончил среднюю школу перед поступлением в университет, заложив базовую подготовку по математике, физике и точным наукам.",
            items: [
              "Полное среднее образование до поступления в КБТУ",
              "Границы приватности: оценки, документы и персональные идентификаторы не публикуются"
            ]
          }
        ]
      },
      kk: {
        kicker: "Академиялық негіз",
        title: "Білім",
        lead:
          "Есептеу жүйелеріне, бағдарламалық қамтамасыз ету негіздеріне және аналитикалық ойлауға бағытталған техникалық білім.",
        cards: [
          {
            badge: "Қазіргі университет",
            title: "ҚБТУ — Есептеу техникасы және бағдарламалық қамтамасыз ету (ВТиПО)",
            text:
              "Бакалавриат бағдарламасының 3-курс студенті. Компьютерлік архитектура, бағдарламалау, математика және веб-технологиялар бойынша білім аламын.",
            items: [
              "Бағдарлама: Бакалавриат, Есептеу техникасы және бағдарламалық қамтамасыз ету",
              "Оқу сатысы: 3-курс",
              "Негізгі бағыттар: жүйелік ойлау, БҚ әзірлеу негіздері және тәжірибелік жұмыстар"
            ]
          },
          {
            badge: "Орта білім",
            title: "Орта мектеп",
            text:
              "Университетке түсер алдында орта мектепті аяқтап, математика мен физика бойынша іргелі дайындық алдым.",
            items: [
              "ҚБТУ-ға дейін толық орта білім алынды",
              "Құпиялылық: бағалар, транскрипттер және жеке құжаттар жарияланбайды"
            ]
          }
        ]
      },
      es: {
        kicker: "Formación académica",
        title: "Educación",
        lead:
          "Formación universitaria en ingeniería centrada en sistemas informáticos, fundamentos de software y resolución analítica de problemas.",
        cards: [
          {
            badge: "Universidad actual",
            title: "KBTU — Sistemas Informáticos y Software (ВТиПО)",
            text:
              "Estudiante de 3.er año del programa de grado, desarrollando competencias en arquitectura de computadores, programación, matemáticas y tecnologías web.",
            items: [
              "Programa: Grado en Sistemas Informáticos y Software (ВТиПО)",
              "Curso actual: 3.er año",
              "Áreas clave: pensamiento sistémico, fundamentos de ingeniería de software y laboratorios prácticos"
            ]
          },
          {
            badge: "Educación secundaria",
            title: "Escuela secundaria",
            text:
              "Educación secundaria completada antes del ingreso universitario, consolidando bases en matemáticas, física y hábitos de estudio.",
            items: [
              "Currículo completo de secundaria finalizado antes de KBTU",
              "Límite de privacidad: no se publican calificaciones, expedientes ni datos personales privados"
            ]
          }
        ]
      }
    },

    subjects: {
      en: {
        kicker: "Learning Portfolio",
        title: "Completed Subjects",
        lead:
          "Selected completed coursework across web technologies, mathematics, and physical sciences — presented transparently without exposing private grades or transcripts.",
        cards: [
          {
            badge: "Computing",
            title: "Web Development (Web Dev)",
            text:
              "Foundations of semantic HTML, responsive CSS layouts, client-side JavaScript interactivity, accessibility basics, and structured static deployment."
          },
          {
            badge: "Natural Science",
            title: "Physics 1",
            text:
              "Classical mechanics, physical modeling, quantitative measurement concepts, and analytical problem solving useful for hardware curiosity."
          },
          {
            badge: "Mathematics",
            title: "Calculus",
            text:
              "Limits, derivatives, integrals, and mathematical reasoning that underpin computer science analysis and engineering modeling."
          },
          {
            full: true,
            badge: "Core Curriculum",
            title: "Additional Foundational Coursework",
            text:
              "Alongside the subjects above, my 1st–3rd year curriculum covers core Computer Systems & Software topics including programming fundamentals, algorithms, operating systems concepts, and engineering practice. Only verified completed areas are listed, with zero fabricated grades."
          }
        ]
      },
      ru: {
        kicker: "Учебное портфолио",
        title: "Пройденные предметы",
        lead:
          "Ключевые завершённые дисциплины по веб-разработке, физике и математике — честно и точно, без публикации личных оценок и ведомостей.",
        cards: [
          {
            badge: "Информатика",
            title: "Веб-разработка (Web Dev)",
            text:
              "Семантический HTML5, адаптивная вёрстка на CSS, клиентский JavaScript, основы доступности и публикация статических веб-приложений."
          },
          {
            badge: "Естественные науки",
            title: "Физика 1",
            text:
              "Классическая механика, физическое моделирование, работа с величинами и аналитическое решение задач — полезная база для понимания аппаратной части."
          },
          {
            badge: "Математика",
            title: "Математический анализ (Calculus)",
            text:
              "Пределы, производные, интегралы и математическая логика, формирующие основу для алгоритмического и инженерного мышления."
          },
          {
            full: true,
            badge: "Базовая программа",
            title: "Сопутствующие дисциплины специальности",
            text:
              "Помимо перечисленных курсов, программа 1–3 курсов ВТиПО включает базовое программирование, алгоритмы, концепции операционных систем и компьютерную инженерию. Опубликованы только фактические направления без вымышленных оценок."
          }
        ]
      },
      kk: {
        kicker: "Оқу портфолиосы",
        title: "Өтілген пәндер",
        lead:
          "Веб-әзірлеу, физика және математика бойынша өтілген негізгі пәндер — бағалар мен жеке оқу құжаттарын жарияламай, нақты мазмұнымен берілген.",
        cards: [
          {
            badge: "Есептеу ісі",
            title: "Веб-әзірлеу (Web Dev)",
            text:
              "Семантикалық HTML5, бейімделгіш CSS макеттері, клиенттік JavaScript интерактивтілігі, қолжетімділік негіздері және статикалық орналастыру."
          },
          {
            badge: "Жаратылыстану",
            title: "Физика 1",
            text:
              "Классикалық механика, физикалық модельдеу және аналитикалық есептер шығару — электроника мен аппаратураны түсінуге көмектесетін негіз."
          },
          {
            badge: "Математика",
            title: "Математикалық талдау (Calculus)",
            text:
              "Шектер, туындылар, интегралдар және инженерлік есептеулерге қажетті математикалық талдау дағдылары."
          },
          {
            full: true,
            badge: "Негізгі бағдарлама",
            title: "Мамандықтың қосымша пәндері",
            text:
              "Жоғарыдағы пәндермен қатар 1–3 курс оқу бағдарламасында бағдарламалау негіздері, алгоритмдер, операциялық жүйелер тұжырымдамалары және компьютерлік инженерия қамтылған. Тек нақты оқылған бағыттар көрсетілген."
          }
        ]
      },
      es: {
        kicker: "Portafolio académico",
        title: "Asignaturas cursadas",
        lead:
          "Selección de materias completadas en desarrollo web, física y cálculo — presentadas con precisión y sin publicar calificaciones privadas.",
        cards: [
          {
            badge: "Informática",
            title: "Desarrollo Web (Web Dev)",
            text:
              "Fundamentos de HTML semántico, maquetación CSS adaptable, interactividad con JavaScript en el cliente, accesibilidad básica y despliegue estático."
          },
          {
            badge: "Ciencias",
            title: "Física 1",
            text:
              "Mecánica clásica, modelado físico y resolución cuantitativa de problemas, útiles como base para comprender el hardware."
          },
          {
            badge: "Matemáticas",
            title: "Cálculo",
            text:
              "Límites, derivadas, integrales y razonamiento matemático aplicados al análisis en ciencias de la computación e ingeniería."
          },
          {
            full: true,
            badge: "Plan de estudios",
            title: "Formación troncal complementaria",
            text:
              "Además de estas asignaturas, los cursos de 1.º a 3.º año abarcan fundamentos de programación, algoritmos, conceptos de sistemas operativos e ingeniería informática, sin incluir notas ni métricas inventadas."
          }
        ]
      }
    },

    achievements: {
      en: {
        kicker: "Verified Certificates",
        title: "Achievements",
        lead:
          "Certificates earned through structured technical programs in software development, Linux administration, and cloud technology.",
        cards: [
          {
            badge: "Samsung",
            title: "Samsung Innovation Campus — Coding & Programming",
            text:
              "Completed the Samsung Innovation Campus Coding & Programming track, strengthening structured programming logic and problem solving."
          },
          {
            badge: "Huawei",
            title: "Huawei Certificate — OpenEuler",
            text:
              "Studied enterprise Linux concepts, package/service management, and open-source operating system workflows on OpenEuler."
          },
          {
            badge: "Huawei",
            title: "Huawei Certificate — Cloud Technology",
            text:
              "Covered core cloud architecture principles, virtualization concepts, and infrastructure services."
          },
          {
            badge: "Huawei",
            title: "Huawei Certificate — System Administration (Red Hat)",
            text:
              "Practiced Red Hat-oriented system administration tasks: users, permissions, storage, networking basics, and service maintenance."
          }
        ]
      },
      ru: {
        kicker: "Сертификаты",
        title: "Достижения",
        lead:
          "Сертификаты, полученные по итогам специализированных курсов в области программирования, администрирования Linux и облачных технологий.",
        cards: [
          {
            badge: "Samsung",
            title: "Samsung Innovation Campus — Coding & Programming",
            text:
              "Прошёл программу Samsung Innovation Campus по программированию, укрепив навыки алгоритмического мышления и разработки."
          },
          {
            badge: "Huawei",
            title: "Сертификат Huawei — OpenEuler",
            text:
              "Изучение архитектуры корпоративного Linux, управления пакетами, сервисами и рабочих процессов в OpenEuler."
          },
          {
            badge: "Huawei",
            title: "Сертификат Huawei — Cloud Technology",
            text:
              "Освоение базовых принципов облачной архитектуры, виртуализации и облачных инфраструктурных сервисов."
          },
          {
            badge: "Huawei",
            title: "Сертификат Huawei — System Administration (Red Hat)",
            text:
              "Практика системного администрирования в экосистеме Red Hat: пользователи, права доступа, хранилище, сеть и обслуживание служб."
          }
        ]
      },
      kk: {
        kicker: "Сертификаттар",
        title: "Жетістіктер",
        lead:
          "Бағдарламалау, Linux жүйелік әкімшілендіру және бұлттық технологиялар бағытындағы арнайы бағдарламалар бойынша алынған сертификаттар.",
        cards: [
          {
            badge: "Samsung",
            title: "Samsung Innovation Campus — Coding & Programming",
            text:
              "Samsung Innovation Campus бағдарламалау курсын аяқтап, алгоритмдік ойлау және код жазу дағдыларын жетілдірдім."
          },
          {
            badge: "Huawei",
            title: "Huawei сертификаты — OpenEuler",
            text:
              "OpenEuler негізінде корпоративтік Linux тұжырымдамаларын, пакеттер мен сервистерді басқаруды меңгеру."
          },
          {
            badge: "Huawei",
            title: "Huawei сертификаты — Cloud Technology",
            text:
              "Бұлттық архитектура негіздері, виртуализация және инфрақұрылымдық сервистер бойынша дайындық."
          },
          {
            badge: "Huawei",
            title: "Huawei сертификаты — System Administration (Red Hat)",
            text:
              "Red Hat бағытындағы жүйелік әкімшілендіру тәжірибесі: пайдаланушылар, қолжетімділік құқықтары, желі және жүйелік қызметтер."
          }
        ]
      },
      es: {
        kicker: "Certificados obtenidos",
        title: "Logros",
        lead:
          "Certificaciones obtenidas en programas técnicos de programación, administración de sistemas Linux y tecnología en la nube.",
        cards: [
          {
            badge: "Samsung",
            title: "Samsung Innovation Campus — Coding & Programming",
            text:
              "Programa completado en Samsung Innovation Campus sobre programación, fortaleciendo la lógica algorítmica y la resolución de problemas."
          },
          {
            badge: "Huawei",
            title: "Certificado Huawei — OpenEuler",
            text:
              "Estudio de fundamentos de Linux empresarial, gestión de paquetes y servicios, y flujos de trabajo en OpenEuler."
          },
          {
            badge: "Huawei",
            title: "Certificado Huawei — Cloud Technology",
            text:
              "Fundamentos de arquitectura cloud, conceptos de virtualización y servicios de infraestructura en la nube."
          },
          {
            badge: "Huawei",
            title: "Certificado Huawei — System Administration (Red Hat)",
            text:
              "Práctica de administración de sistemas orientada a Red Hat: usuarios, permisos, almacenamiento, redes básicas y mantenimiento de servicios."
          }
        ]
      }
    },

    activities: {
      en: {
        kicker: "Beyond Classroom",
        title: "Extracurricular Activities",
        lead:
          "Personal initiatives that sharpen both low-level Linux understanding and patient, detail-oriented craftsmanship.",
        cards: [
          {
            badge: "Desktop Linux",
            title: "Custom Wayland Desktop Environment via GTK4",
            text:
              "Exploring desktop shell design and Wayland workflows using GTK4 — learning how panels, windows, styling, and user ergonomics come together on modern GNU/Linux."
          },
          {
            badge: "Community",
            title: "Following Tech & Linux Discussions",
            text:
              "Keeping up with developer updates, Linux desktop news, and open-source discussions online (such as Twitter/X tech feeds) to stay aware of new tools."
          }
        ]
      },
      ru: {
        kicker: "Вне учёбы",
        title: "Внеучебная активность",
        lead:
          "Личные занятия, которые одновременно развивают понимание Linux-систем и тренируют внимательность к деталям.",
        cards: [
          {
            badge: "Desktop Linux",
            title: "Собственное окружение рабочего стола Wayland на GTK4",
            text:
              "Экспериментирую с созданием пользовательского окружения под Wayland с использованием GTK4 — изучаю устройство панелей, интерфейсов, стилей и эргономику рабочего стола GNU/Linux."
          },
          {
            badge: "Сообщество",
            title: "Чтение технологических лент",
            text:
              "Слежу за новостями Linux, open-source и разработки в социальных сетях (в том числе в Twitter/X), чтобы оставаться в курсе новых инструментов и практик."
          }
        ]
      },
      kk: {
        kicker: "Сабақтан тыс",
        title: "Қосымша іс-әрекеттер",
        lead:
          "GNU/Linux жүйесін тереңірек түсінуге және ұқыптылық пен төзімділікті дамытуға көмектесетін жеке қызығушылықтар.",
        cards: [
          {
            badge: "Desktop Linux",
            title: "GTK4 арқылы жеке Wayland жұмыс үстелі ортасы",
            text:
              "GTK4 көмегімен Wayland ортасына арналған жеке жұмыс үстелі интерфейсін жасап көру — панельдер, терезелер мен Linux эргономикасын тәжірибеде зерттеу."
          },
          {
            badge: "Қауымдастық",
            title: "Технологиялық жаңалықтарды бақылау",
            text:
              "Open-source, Linux және әзірлеушілер қауымдастығының жаңалықтарын (соның ішінде Twitter/X арқылы) қадағалап отыру."
          }
        ]
      },
      es: {
        kicker: "Fuera de clase",
        title: "Actividades extracurriculares",
        lead:
          "Iniciativas personales que fortalecen tanto mi conocimiento práctico de Linux como la precisión manual y la constancia.",
        cards: [
          {
            badge: "Linux de escritorio",
            title: "Entorno de escritorio Wayland propio con GTK4",
            text:
              "Explorando el diseño de shells de escritorio y flujos de trabajo en Wayland usando GTK4: paneles, interfaces, estilos y ergonomía en GNU/Linux moderno."
          },
          {
            badge: "Comunidad",
            title: "Seguimiento de comunidades tecnológicas",
            text:
              "Lectura habitual de novedades de Linux, software libre y desarrollo en redes como Twitter/X para mantenerme al día con nuevas herramientas."
          }
        ]
      }
    },

    craft: {
      en: {
        kicker: "Handmade Works",
        title: "Creative Craft",
        lead:
          "A dedicated space for my handmade projects, anime papercraft figures, and physical craft builds.",
        cards: []
      },
      ru: {
        kicker: "Ручная работа",
        title: "Творчество и крафт",
        lead:
          "Отдельный раздел для моих изделий ручной работы: аниме-паперкрафт, моделирование и физический крафт.",
        cards: []
      },
      kk: {
        kicker: "Қолөнер туындылары",
        title: "Шығармашылық және қолөнер",
        lead:
          "Қолдан жасалған бұйымдарға, аниме паперкрафт мүсіндеріне және физикалық крафт жобаларына арналған бөлім.",
        cards: []
      },
      es: {
        kicker: "Hecho a mano",
        title: "Artesanía Creativa",
        lead:
          "Un espacio dedicado a mis proyectos hechos a mano, figuras de papercraft de anime y creaciones físicas.",
        cards: []
      }
    },

    projects: {
      en: {
        kicker: "Skill Evidence",
        title: "Projects & Evidence",
        lead:
          "Selected technical work and practical evidence presented honestly with safe-to-publish links only — zero secrets, tokens, or unverified metrics.",
        cards: [
          {
            badge: "Desktop / GTK4",
            title: "GTK4 Wayland Desktop Environment",
            text:
              "Ongoing personal project building a custom Wayland desktop environment with GTK4. Helps me explore GUI toolkits, Linux desktop plumbing, and compositor interaction.",
            pills: ["GTK4", "Wayland", "GNU/Linux"],
            links: [
              { label: "GitHub Profile (@Fedor-Hill)", url: "https://github.com/Fedor-Hill" }
            ]
          },
          {
            badge: "Web Portfolio",
            title: "Multilingual Metro Portfolio Website",
            text:
              "Static, zero-dependency personal portfolio built with semantic HTML5, solid Metro CSS Grid (desktop horizontal canvas & mobile vertical tiles), and 4-language client-side i18n (KZ/RU/EN/ES).",
            pills: ["HTML5", "CSS3", "Vanilla JS", "UTF-8 i18n", "GitHub Pages"],
            links: [
              { label: "Repository on GitHub", url: "https://github.com/Fedor-Hill/Fedor-Hill" }
            ]
          },
          {
            full: true,
            badge: "Infrastructure Lab",
            title: "Linux SysAdmin & Cloud Practice",
            text:
              "Practical command-line and service administration exercises across GNU/Linux, OpenEuler, Red Hat concepts, and cloud basics backed by Huawei and Samsung Innovation Campus training.",
            pills: ["System Administration", "OpenEuler", "Red Hat Concepts", "Cloud Basics", "SSH / Git"]
          }
        ]
      },
      ru: {
        kicker: "Практика и навыки",
        title: "Проекты и подтверждение навыков",
        lead:
          "Подборка технических проектов и практического опыта с честным описанием и только безопасными публичными ссылками — без секретов и выдуманных показателей.",
        cards: [
          {
            badge: "Desktop / GTK4",
            title: "Окружение рабочего стола Wayland на GTK4",
            text:
              "Личный проект по созданию собственного окружения рабочего стола для Wayland с использованием GTK4. Позволяет глубже изучить графические тулкиты и устройство Linux-десктопа.",
            pills: ["GTK4", "Wayland", "GNU/Linux"],
            links: [
              { label: "Профиль GitHub (@Fedor-Hill)", url: "https://github.com/Fedor-Hill" }
            ]
          },
          {
            badge: "Веб-портфолио",
            title: "Мультиязычный сайт-портфолио в стиле Metro",
            text:
              "Статический сайт без внешних зависимостей: семантический HTML5, сплошная Metro-сетка на CSS Grid (горизонтальный канвас на ПК и вертикальная сетка на телефоне) и перевод на 4 языка (KZ/RU/EN/ES).",
            pills: ["HTML5", "CSS3", "Vanilla JS", "UTF-8 i18n", "GitHub Pages"],
            links: [
              { label: "Репозиторий на GitHub", url: "https://github.com/Fedor-Hill/Fedor-Hill" }
            ]
          },
          {
            full: true,
            badge: "Инфраструктура",
            title: "Практика Linux SysAdmin и облачных технологий",
            text:
              "Регулярная практика работы в командной строке GNU/Linux, настройка сервисов, изучение OpenEuler, администрирования Red Hat и основ облачных технологий в рамках курсов Huawei и Samsung.",
            pills: ["Системное администрирование", "OpenEuler", "Red Hat", "Cloud Basics", "SSH / Git"]
          }
        ]
      },
      kk: {
        kicker: "Дағды дәлелдері",
        title: "Жобалар және тәжірибе",
        lead:
          "Тек қауіпсіз ашық сілтемелері бар техникалық жобалар мен тәжірибелік жұмыстар — ешқандай құпия кілтсіз және артық уәдесіз.",
        cards: [
          {
            badge: "Desktop / GTK4",
            title: "GTK4 негізіндегі Wayland жұмыс үстелі ортасы",
            text:
              "GTK4 көмегімен Wayland үшін жеке жұмыс үстелі ортасын жасау жобасы. Linux графикалық қабаты мен интерфейстің жұмысын терең түсінуге мүмкіндік береді.",
            pills: ["GTK4", "Wayland", "GNU/Linux"],
            links: [
              { label: "GitHub профилі (@Fedor-Hill)", url: "https://github.com/Fedor-Hill" }
            ]
          },
          {
            badge: "Веб-портфолио",
            title: "Көптілді Metro стильді портфолио сайты",
            text:
              "Сыртқы тәуелділіксіз жасалған статикалық сайт: семантикалық HTML5, тұтас түсті Metro CSS Grid және 4 тілдік қолдау (KZ/RU/EN/ES).",
            pills: ["HTML5", "CSS3", "Vanilla JS", "UTF-8 i18n", "GitHub Pages"],
            links: [
              { label: "GitHub репозиторийі", url: "https://github.com/Fedor-Hill/Fedor-Hill" }
            ]
          },
          {
            full: true,
            badge: "Инфрақұрылым",
            title: "Linux SysAdmin және бұлттық тәжірибе",
            text:
              "GNU/Linux терминалымен жұмыс, сервистерді баптау, OpenEuler, Red Hat әкімшілендіру негіздері және Huawei мен Samsung бағдарламаларындағы тәжірибелік тапсырмалар.",
            pills: ["Жүйелік әкімшілендіру", "OpenEuler", "Red Hat", "Бұлт негіздері", "SSH / Git"]
          }
        ]
      },
      es: {
        kicker: "Evidencia técnica",
        title: "Proyectos y habilidades",
        lead:
          "Selección de trabajos técnicos y práctica demostrada con enlaces públicos seguros — sin credenciales ni métricas inventadas.",
        cards: [
          {
            badge: "Escritorio / GTK4",
            title: "Entorno de escritorio Wayland en GTK4",
            text:
              "Proyecto personal continuo creando un entorno de escritorio Wayland propio con GTK4 para profundizar en toolkits gráficos y arquitectura de escritorio en Linux.",
            pills: ["GTK4", "Wayland", "GNU/Linux"],
            links: [
              { label: "Perfil en GitHub (@Fedor-Hill)", url: "https://github.com/Fedor-Hill" }
            ]
          },
          {
            badge: "Portafolio Web",
            title: "Portafolio Metro multilingüe",
            text:
              "Sitio estático sin dependencias externas construido con HTML5 semántico, CSS Grid estilo Metro con colores sólidos y soporte completo en 4 idiomas (KZ/RU/EN/ES).",
            pills: ["HTML5", "CSS3", "Vanilla JS", "UTF-8 i18n", "GitHub Pages"],
            links: [
              { label: "Repositorio en GitHub", url: "https://github.com/Fedor-Hill/Fedor-Hill" }
            ]
          },
          {
            full: true,
            badge: "Laboratorio",
            title: "Práctica de administración Linux y Cloud",
            text:
              "Ejercicios prácticos de línea de comandos en GNU/Linux, administración de servicios, OpenEuler, fundamentos Red Hat y tecnología en la nube respaldados por formación de Huawei y Samsung.",
            pills: ["Administración de Sistemas", "OpenEuler", "Red Hat", "Cloud Basics", "SSH / Git"]
          }
        ]
      }
    },

    plans: {
      en: {
        kicker: "Growth Direction",
        title: "Future Plans",
        lead:
          "Short- and medium-term goals connecting university training with real infrastructure work and hands-on hardware skills.",
        cards: [
          {
            badge: "Short Term",
            title: "Find Engineering Internships",
            text:
              "Apply my GNU/Linux, System Administration, and DevOps foundation in a real team environment through student internships."
          },
          {
            badge: "Medium Term",
            title: "Work in My Specialty",
            text:
              "Grow into a full role in Computer Systems and Software — supporting Linux infrastructure, automation, and dependable systems."
          },
          {
            badge: "Practical Curiosity",
            badgeVariant: "rose",
            title: "Learn Electronics Device Repair",
            text:
              "Build hands-on diagnostics and hardware troubleshooting skills to understand and repair everyday electronic devices."
          }
        ]
      },
      ru: {
        kicker: "Вектор развития",
        title: "Планы на будущее",
        lead:
          "Краткосрочные и среднесрочные цели, соединяющие университетскую базу с реальной работой в инфраструктуре и интересом к ремонту электроники.",
        cards: [
          {
            badge: "Ближайшая цель",
            title: "Найти стажировку",
            text:
              "Применить знания GNU/Linux, системного администрирования и DevOps в реальной команде на производственной или студенческой стажировке."
          },
          {
            badge: "Среднесрочная цель",
            title: "Работа по специальности",
            text:
              "Начать карьеру в сфере ВТиПО — развиваться в сопровождении Linux-инфраструктуры, автоматизации и надёжных систем."
          },
          {
            badge: "Практический интерес",
            badgeVariant: "rose",
            title: "Научиться ремонту электроники",
            text:
              "Освоить диагностику неисправностей и практический ремонт электронных устройств, чтобы лучше понимать не только ПО, но и «железо»."
          }
        ]
      },
      kk: {
        kicker: "Даму бағыты",
        title: "Болашақ жоспарлар",
        lead:
          "Университеттік білімді нақты инфрақұрылымдық тәжірибемен және электрониканы жөндеу дағдыларымен ұштастыратын алдағы мақсаттар.",
        cards: [
          {
            badge: "Қысқа мерзім",
            title: "Тағылымдамадан өту",
            text:
              "GNU/Linux, жүйелік әкімшілендіру және DevOps негіздерін нақты команда құрамында тәжірибеде қолдану."
          },
          {
            badge: "Орта мерзім",
            title: "Мамандығым бойынша жұмыс",
            text:
              "Есептеу техникасы және БҚ саласында кәсіби мансап бастап, Linux инфрақұрылымын сүйемелдеу және автоматтандыру бағытында даму."
          },
          {
            badge: "Қолданбалы қызығушылық",
            badgeVariant: "rose",
            title: "Электрондық құрылғыларды жөндеуді үйрену",
            text:
              "Бағдарламалық жасақтамамен қатар аппаратураны терең түсіну үшін электрониканы диагностикалау мен жөндеуді меңгеру."
          }
        ]
      },
      es: {
        kicker: "Dirección de crecimiento",
        title: "Planes futuros",
        lead:
          "Metas a corto y medio plazo que conectan la formación universitaria con el trabajo real en infraestructura y el aprendizaje práctico de hardware.",
        cards: [
          {
            badge: "Corto plazo",
            title: "Conseguir prácticas profesionales",
            text:
              "Aplicar mi base en GNU/Linux, administración de sistemas y DevOps dentro de un equipo real mediante prácticas."
          },
          {
            badge: "Medio plazo",
            title: "Trabajar en mi especialidad",
            text:
              "Incorporarme profesionalmente al ámbito de Sistemas Informáticos y Software, dando soporte a infraestructura Linux y automatización."
          },
          {
            badge: "Curiosidad práctica",
            badgeVariant: "rose",
            title: "Aprender reparación de electrónica",
            text:
              "Desarrollar habilidades prácticas de diagnóstico y reparación de dispositivos electrónicos para comprender mejor tanto el software como el hardware."
          }
        ]
      }
    },

    contact: {
      en: {
        kicker: "Contact Me",
        title: "Contact Me",
        emailTitle: "Email",
        emailText:
          "Use this email address for internship inquiries, academic questions, or technical collaboration:",
        privacyTitle: "Privacy Note",
        privacyText:
          "Messages sent to fedor.hill69@gmail.com are used solely to respond to relevant inquiries and are not shared publicly on the website.",
        githubTitle: "GitHub Profile",
        githubText:
          "View my repositories, Linux desktop experiments, and portfolio source code on GitHub:",
        githubLabel: "github.com/Fedor-Hill",
        githubUrl: "https://github.com/Fedor-Hill"
      },
      ru: {
        kicker: "Связаться со мной",
        title: "Связаться со мной",
        emailTitle: "Электронная почта",
        emailText:
          "Используйте этот адрес для вопросов о стажировках, учебных проектах или техническом сотрудничестве:",
        privacyTitle: "Примечание о приватности",
        privacyText:
          "Сообщения, отправленные на fedor.hill69@gmail.com, используются исключительно для ответа на обращения и не публикуются на сайте.",
        githubTitle: "Профиль GitHub",
        githubText:
          "Мои репозитории, эксперименты с рабочим столом Linux и исходный код портфолио на GitHub:",
        githubLabel: "github.com/Fedor-Hill",
        githubUrl: "https://github.com/Fedor-Hill"
      },
      kk: {
        kicker: "Менімен байланысу",
        title: "Менімен байланысу",
        emailTitle: "Электрондық пошта",
        emailText:
          "Тағылымдама, оқу сұрақтары немесе техникалық ынтымақтастық бойынша осы адреске жаза аласыз:",
        privacyTitle: "Құпиялылық туралы ескертпе",
        privacyText:
          "fedor.hill69@gmail.com адресіне жіберілген хабарламалар тек сұрауларға жауап беру үшін қолданылады және сайтта жарияланбайды.",
        githubTitle: "GitHub профилі",
        githubText:
          "Менің репозиторийлерім, Linux жұмыс үстелі тәжірибелерім және портфолио коды GitHub-та:",
        githubLabel: "github.com/Fedor-Hill",
        githubUrl: "https://github.com/Fedor-Hill"
      },
      es: {
        kicker: "Contáctame",
        title: "Contáctame",
        emailTitle: "Correo electrónico",
        emailText:
          "Usa esta dirección de correo para consultas sobre prácticas, temas académicos o colaboración técnica:",
        privacyTitle: "Nota de privacidad",
        privacyText:
          "Los mensajes enviados a fedor.hill69@gmail.com se utilizan únicamente para responder consultas relevantes y no se publican en el sitio web.",
        githubTitle: "Perfil de GitHub",
        githubText:
          "Explora mis repositorios, experimentos de escritorio Linux y el código fuente en GitHub:",
        githubLabel: "github.com/Fedor-Hill",
        githubUrl: "https://github.com/Fedor-Hill"
      }
    }
  };

  const DEFAULT_PORTFOLIO_DATA = {
    certificates: [
      {
        title: {
          en: "Samsung Innovation Campus — Coding & Programming",
          ru: "Samsung Innovation Campus — Coding & Programming",
          kk: "Samsung Innovation Campus — Coding & Programming",
          es: "Samsung Innovation Campus — Coding & Programming"
        },
        issuer: "Samsung",
        accentColor: "#1428a0",
        date: "2024",
        description: {
          en: "Completed the Samsung Innovation Campus Coding & Programming track, strengthening structured programming logic and problem solving.",
          ru: "Прошёл программу Samsung Innovation Campus по программированию, укрепив навыки алгоритмического мышления и разработки.",
          kk: "Samsung Innovation Campus бағдарламалау бағытын аяқтап, алгоритмдік ойлау мен есеп шығару дағдыларын нығайттым.",
          es: "Completé el programa Coding & Programming de Samsung Innovation Campus, fortaleciendo la lógica de programación y resolución de problemas."
        },
        tags: ["Coding", "Algorithms", "Problem Solving"],
        image: ""
      },
      {
        title: {
          en: "Huawei Certificate — OpenEuler",
          ru: "Сертификат Huawei — OpenEuler",
          kk: "Huawei сертификаты — OpenEuler",
          es: "Certificado Huawei — OpenEuler"
        },
        issuer: "Huawei",
        accentColor: "#cf0a2c",
        date: "2026",
        description: {
          en: "Studied enterprise Linux concepts, package/service management, and open-source operating system workflows on OpenEuler.",
          ru: "Изучение архитектуры корпоративного Linux, управления пакетами, сервисами и рабочих процессов в OpenEuler.",
          kk: "Корпоративтік Linux негіздері, пакеттер мен сервистерді басқару және OpenEuler жүйесіндегі жұмыс процестерін меңгердім.",
          es: "Estudio de conceptos de Linux empresarial, gestión de paquetes y servicios, y flujos de trabajo en OpenEuler."
        },
        tags: ["OpenEuler", "Enterprise Linux", "CLI"],
        image: ""
      },
      {
        title: {
          en: "Huawei Certificate — Cloud Technology",
          ru: "Сертификат Huawei — Cloud Technology",
          kk: "Huawei сертификаты — Cloud Technology",
          es: "Certificado Huawei — Cloud Technology"
        },
        issuer: "Huawei",
        accentColor: "#0078d7",
        date: "2026",
        description: {
          en: "Covered core cloud architecture principles, virtualization concepts, and infrastructure services.",
          ru: "Освоение базовых принципов облачной архитектуры, виртуализации и облачных инфраструктурных сервисов.",
          kk: "Бұлттық архитектураның негізгі қағидалары, виртуализация және инфрақұрылымдық сервистермен таныстым.",
          es: "Principios fundamentales de arquitectura en la nube, virtualización y servicios de infraestructura."
        },
        tags: ["Cloud", "Virtualization", "Infrastructure"],
        image: ""
      },
      {
        title: {
          en: "Red Hat System Administration I (RH124)",
          ru: "Red Hat System Administration I (RH124)",
          kk: "Red Hat System Administration I (RH124)",
          es: "Red Hat System Administration I (RH124)"
        },
        issuer: "Red Hat",
        accentColor: "#cc0000",
        date: "2026",
        description: {
          en: "Practiced Red Hat-oriented system administration tasks: users, permissions, storage, networking basics, and service maintenance.",
          ru: "Практика системного администрирования в экосистеме Red Hat: пользователи, права доступа, хранилище, сеть и обслуживание служб.",
          kk: "Red Hat жүйелік әкімшілендіру тәжірибесі: пайдаланушылар, рұқсаттар, сақтау жүйесі, желі негіздері және қызметтерді баптау.",
          es: "Práctica de administración de sistemas en Red Hat: usuarios, permisos, almacenamiento, redes y mantenimiento de servicios."
        },
        tags: ["Red Hat", "RH124", "SysAdmin", "Linux"],
        image: "materials/certificats/red-hat-system-administration-i-rh124-rha-ver-10.png"
      }
    ],
    projects: [
      {
        title: {
          en: "Wayland DE (GTK4)",
          ru: "Wayland DE (GTK4)",
          kk: "Wayland DE (GTK4)",
          es: "Wayland DE (GTK4)"
        },
        subtitle: {
          en: "Personal Wayland desktop components built with GTK4 on GNU/Linux.",
          ru: "Личный проект по созданию собственного окружения рабочего стола для Wayland на GTK4.",
          kk: "GTK4 арқылы Wayland үшін жеке жұмыс үстелі ортасын жасау жобасы.",
          es: "Proyecto personal para construir componentes de escritorio Wayland con GTK4 en GNU/Linux."
        },
        badge: "Desktop / GTK4",
        accentColor: "#0078d7",
        tags: ["GTK4", "Wayland", "GNU/Linux"],
        link: "https://github.com/Fedor-Hill",
        linkLabel: "GitHub (@Fedor-Hill)",
        image: ""
      },
      {
        title: {
          en: "Multilingual Metro Portfolio",
          ru: "Мультиязычное Metro-портфолио",
          kk: "Көптілді Metro портфолио",
          es: "Portafolio Metro Multilingüe"
        },
        subtitle: {
          en: "4-language static portfolio with Windows 8.1 live tiles & zero dependencies.",
          ru: "Статический сайт-портфолио на 4 языках с живыми плитками Windows 8.1 без зависимостей.",
          kk: "Тәуелсіздіксіз 4 тілді статикалық портфолио және Windows 8.1 тірі тақталары.",
          es: "Portafolio estático en 4 idiomas con live tiles estilo Windows 8.1 y cero dependencias."
        },
        badge: "Web Portfolio",
        accentColor: "#00797b",
        tags: ["HTML5", "CSS3", "Vanilla JS", "i18n"],
        link: "https://github.com/Fedor-Hill/Fedor-Hill",
        linkLabel: "GitHub Repo",
        image: ""
      },
      {
        title: {
          en: "Linux & Cloud Labs",
          ru: "Практика Linux и Cloud",
          kk: "Linux және бұлттық зертханалар",
          es: "Prácticas Linux y Cloud"
        },
        subtitle: {
          en: "Command-line, service administration, OpenEuler & Red Hat SysAdmin practice.",
          ru: "Практические задачи администрирования сервисов GNU/Linux, OpenEuler, Red Hat и облачных основ.",
          kk: "GNU/Linux, OpenEuler, Red Hat жүйелік әкімшілендіру және бұлттық технологиялар тәжірибесі.",
          es: "Prácticas de línea de comandos, administración de servicios, OpenEuler, Red Hat y bases de cloud."
        },
        badge: "Infrastructure Lab",
        accentColor: "#2d89ef",
        tags: ["SysAdmin", "OpenEuler", "Red Hat", "SSH / Git"],
        link: "",
        full: true,
        image: ""
      }
    ],
    papercrafts: [
      {
        title: {
          en: "Anime Papercraft — Figure #1",
          ru: "Аниме-паперкрафт — Фигурка #1",
          kk: "Аниме паперкрафт — Мүсін #1",
          es: "Papercraft de Anime — Figura #1"
        },
        description: {
          en: "Precision 3D paper modeling of anime figures as a hands-on creative hobby.",
          ru: "Точная сборка объёмных аниме-фигурок из бумаги — тренировка усидчивости и внимания к деталям.",
          kk: "Қағаздан көлемді аниме мүсіндерін дәлдікпен құрастыру — шыдамдылық пен ұқыптылықты дамытатын хобби.",
          es: "Modelado 3D de precisión en papel de figuras de anime como pasatiempo creativo."
        },
        accentColor: "#8b2f88",
        date: "2025",
        tags: ["Papercraft", "3D Modeling", "Anime"],
        image: "materials/papercrafts/photo_1.jpg"
      },
      {
        title: {
          en: "Anime Papercraft — Figure #2",
          ru: "Аниме-паперкрафт — Фигурка #2",
          kk: "Аниме паперкрафт — Мүсін #2",
          es: "Papercraft de Anime — Figura #2"
        },
        description: {
          en: "Multi-part paper figure assembly requiring spatial planning and steady precision.",
          ru: "Многосоставная бумажная модель, требующая пространственного мышления и аккуратности.",
          kk: "Кеңістіктік жоспарлау мен дәлдікті талап ететін көп бөлікті қағаз мүсін.",
          es: "Ensamblaje de figura de papel multiparte que requiere planificación espacial y precisión."
        },
        accentColor: "#b4009e",
        date: "2025",
        tags: ["Papercraft", "Handmade", "Craft"],
        image: "materials/papercrafts/photo_2.jpg"
      }
    ],
    nextGoals: [
      {
        title: {
          en: "Internship Ready",
          ru: "Готов к стажировке",
          kk: "Тағылымдамаға дайын",
          es: "Listo para prácticas"
        },
        subtitle: {
          en: "Seeking System Administration, DevOps, or Linux engineering internships.",
          ru: "Ищу стажировку в системном администрировании, DevOps или Linux-инженерии.",
          kk: "Жүйелік әкімшілендіру, DevOps немесе Linux бағытында тағылымдама іздеймін.",
          es: "Busco prácticas en Administración de Sistemas, DevOps o ingeniería Linux."
        },
        accentColor: "#d80073",
        tags: ["SysAdmin", "DevOps", "Linux"]
      },
      {
        title: {
          en: "Work in CS & Software",
          ru: "Работа по специальности",
          kk: "Мамандық бойынша жұмыс",
          es: "Trabajo en Sistemas y Software"
        },
        subtitle: {
          en: "Grow into a specialty role supporting Linux infrastructure and automation.",
          ru: "Развитие в роли специалиста по Linux-инфраструктуре и автоматизации.",
          kk: "Linux инфрақұрылымы мен автоматтандыру саласында маман ретінде өсу.",
          es: "Crecer en un rol especializado manteniendo infraestructura Linux y automatización."
        },
        accentColor: "#6e32c9",
        tags: ["CS&S", "Automation"]
      },
      {
        title: {
          en: "Electronics Repair",
          ru: "Ремонт электроники",
          kk: "Электроника жөндеу",
          es: "Reparación de electrónica"
        },
        subtitle: {
          en: "Build hands-on hardware diagnostics and device repair skills.",
          ru: "Развитие практических навыков диагностики и ремонта аппаратной техники.",
          kk: "Аппараттық диагностика мен құрылғыларды жөндеу дағдыларын дамыту.",
          es: "Desarrollar habilidades prácticas de diagnóstico y reparación de hardware."
        },
        accentColor: "#008299",
        tags: ["Hardware", "Diagnostics"]
      }
    ]
  };

  global.PortfolioContent = {
    EMAIL: "fedor.hill69@gmail.com",
    SECTION_ORDER: SECTION_ORDER,
    SECTIONS: SECTIONS,
    DEFAULT_PORTFOLIO_DATA: DEFAULT_PORTFOLIO_DATA
  };
})(window);
