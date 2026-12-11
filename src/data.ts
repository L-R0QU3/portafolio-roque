export type Lang = 'es' | 'en'
type L<T> = Record<Lang, T>

export const profile = {
  name: 'RØQUE',
  email: 'luis.roquetic@gmail.com',
  github: 'https://github.com/L-R0QU3',
  linkedin: 'https://www.linkedin.com/in/roque-dev/',
  githubLabel: 'github.com/L-R0QU3',
  site: 'luisroque.cl',
  whatsapp: '56931120979',
}

/** Icon: clase de Devicon. mono = sin color de marca (hereda el color del texto). */
export interface Tech { name: string; icon?: string; mono?: boolean }

export const stack: { group: L<string>; items: Tech[] }[] = [
  {
    group: { es: 'Frontend', en: 'Frontend' },
    items: [
      { name: 'React', icon: 'devicon-react-original' },
      { name: 'Vite', icon: 'devicon-vitejs-plain' },
      { name: 'TypeScript', icon: 'devicon-typescript-plain' },
      { name: 'JavaScript', icon: 'devicon-javascript-plain' },
      { name: 'HTML5', icon: 'devicon-html5-plain' },
      { name: 'CSS3', icon: 'devicon-css3-plain' },
      { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-original' },
    ],
  },
  {
    group: { es: 'Backend', en: 'Backend' },
    items: [
      { name: 'Java', icon: 'devicon-java-plain' },
      { name: 'Spring Boot', icon: 'devicon-spring-original' },
      { name: 'Node.js', icon: 'devicon-nodejs-plain' },
      { name: 'Express.js', icon: 'devicon-express-original', mono: true },
      { name: 'Python', icon: 'devicon-python-plain' },
      { name: 'Django', icon: 'devicon-django-plain', mono: true },
      { name: 'Flask', icon: 'devicon-flask-original', mono: true },
      { name: 'REST APIs' },
    ],
  },
  {
    group: { es: 'Bases de datos', en: 'Databases' },
    items: [
      { name: 'PostgreSQL', icon: 'devicon-postgresql-plain' },
      { name: 'MySQL', icon: 'devicon-mysql-plain' },
      { name: 'MongoDB', icon: 'devicon-mongodb-plain' },
      { name: 'SQL' },
      { name: 'Supabase', icon: 'devicon-supabase-plain' },
    ],
  },
  {
    group: { es: 'Herramientas y Cloud', en: 'Tools & Cloud' },
    items: [
      { name: 'Git', icon: 'devicon-git-plain' },
      { name: 'GitHub', icon: 'devicon-github-original', mono: true },
      { name: 'Docker', icon: 'devicon-docker-plain' },
      { name: 'Kubernetes', icon: 'devicon-kubernetes-plain' },
      { name: 'OpenShift', icon: 'devicon-redhat-plain' },
      { name: 'Postman', icon: 'devicon-postman-plain' },
      { name: 'Vercel', icon: 'devicon-vercel-original', mono: true },
      { name: 'Render' },
      { name: 'VS Code', icon: 'devicon-vscode-plain' },
      { name: 'Visual Studio', icon: 'devicon-visualstudio-plain' },
    ],
  },
]

export const extra: Tech[] = [
  { name: 'C#', icon: 'devicon-csharp-plain' },
  { name: 'ASP.NET', icon: 'devicon-dotnetcore-plain' },
  { name: 'Visual Basic', icon: 'devicon-visualbasic-plain' },
  { name: 'Angular', icon: 'devicon-angularjs-plain' },
  { name: 'SQL Server', icon: 'devicon-microsoftsqlserver-plain' },
  { name: 'Firebase', icon: 'devicon-firebase-plain' },
  { name: 'Google Cloud', icon: 'devicon-googlecloud-plain' },
  { name: 'CI/CD' },
]

export const aiTools = ['Claude', 'DeepSeek', 'OpenAI Codex']

export type Status = 'dev' | 'academic' | 'done' | 'proposal'

export interface Project {
  title: string
  status: Status
  desc: L<string>
  tech: string[]
  planned?: boolean
}

export const projects: Project[] = [
  {
    title: 'EduGestion',
    status: 'dev',
    desc: {
      es: 'Aplicación web para la gestión académica y administrativa de establecimientos educativos: cursos, asignaturas, horarios, asistencia, evaluaciones, planificación curricular y herramientas para docentes. Incluye autenticación JWT, control de acceso por roles y segundo factor TOTP. Se ejecuta localmente con Docker Compose.',
      en: 'Web application for the academic and administrative management of schools: courses, subjects, schedules, attendance, assessments, curriculum planning and teacher tools. Includes JWT authentication, role-based access control and TOTP two-factor authentication. Runs locally with Docker Compose.',
    },
    tech: ['Java 21', 'Spring Boot 3', 'React 18', 'PostgreSQL', 'Flyway', 'Docker'],
  },
  {
    title: 'HelpDesk Pro',
    status: 'academic',
    desc: {
      es: 'Aplicación para gestionar solicitudes de soporte técnico: tickets, asignación de técnicos, prioridades, SLA, historial de actividad, usuarios y roles, y panel de indicadores.',
      en: 'Application to manage technical support requests: tickets, technician assignment, priorities, SLAs, activity history, users and roles, and a metrics dashboard.',
    },
    tech: ['Java 21', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL'],
    planned: true,
  },
  {
    title: 'IT Asset Manager',
    status: 'academic',
    desc: {
      es: 'Aplicación para administrar el inventario y ciclo de vida de activos tecnológicos: equipos, asignaciones, movimientos, mantenimientos, garantías, auditoría y reportes.',
      en: 'Application to manage the inventory and lifecycle of technology assets: equipment, assignments, movements, maintenance, warranties, auditing and reports.',
    },
    tech: ['C#', 'ASP.NET Core', 'Entity Framework Core', 'React', 'TypeScript', 'PostgreSQL'],
    planned: true,
  },
  {
    title: 'Turismo Navidad',
    status: 'done',
    desc: {
      es: 'Portal web de atractivos y servicios turísticos de la comuna de Navidad, con panel privado para administrar servicios, categorías, localidades e imágenes. Catálogo dinámico con filtros, información histórica y patrimonial y mapa interactivo.',
      en: 'Web portal for tourist attractions and services in the municipality of Navidad, with a private panel to manage services, categories, locations and images. Dynamic catalog with filters, historical and heritage information, and an interactive map.',
    },
    tech: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'Framer Motion', 'React Leaflet', 'Supabase'],
  },
  {
    title: 'Liceo Pablo Neruda — Web',
    status: 'proposal',
    desc: {
      es: 'Propuesta de modernización de la plataforma web institucional del Liceo Municipal Pablo Neruda de Navidad: navegación por secciones, carrusel, galería, mapa integrado y diseño responsivo. Es una propuesta de frontend; un CMS y panel administrativo se contemplan como ampliación futura.',
      en: 'Modernization proposal for the institutional website of Liceo Municipal Pablo Neruda in Navidad: section navigation, carousel, gallery, embedded map and responsive design. It is a frontend proposal; a CMS and admin panel are considered a future extension.',
    },
    tech: ['React 18', 'Vite', 'Tailwind CSS', 'React Router', 'Lucide React', 'Vercel'],
  },
]

export const statusLabel: Record<Status, L<string>> = {
  dev: { es: 'En desarrollo', en: 'In development' },
  academic: { es: 'Proyecto académico · en desarrollo', en: 'Academic project · in development' },
  done: { es: 'Proyecto Full Stack', en: 'Full Stack project' },
  proposal: { es: 'Propuesta · frontend', en: 'Proposal · frontend' },
}

export const experience: { role: L<string>; org: string; period: string; points: L<string[]> }[] = [
  {
    role: { es: 'Informador Turístico', en: 'Tourist Information Officer' },
    org: 'Ilustre Municipalidad de Navidad',
    period: '2025 – 2026',
    points: {
      es: ['Atención de público y gestión de información del área de turismo.'],
      en: ['Public service and information management for the tourism area.'],
    },
  },
  {
    role: { es: 'Soporte TI, Monitor del Taller de Informática y Gestión de Plataformas Educativas', en: 'IT Support, Computer Workshop Instructor and Educational Platform Management' },
    org: 'Liceo Pablo Neruda',
    period: '2024 – 2025',
    points: {
      es: [
        'Soporte técnico de equipos y resolución de incidencias de hardware, software y conectividad.',
        'Apoyo a docentes y personal administrativo en herramientas tecnológicas y en la plataforma educativa Lirmi.',
        'Gestión y mantenimiento del sitio web institucional (WordPress) entre 2022 y 2024.',
        'Talleres de programación y diseño web para más de 40 estudiantes (2024).',
      ],
      en: [
        'Technical support for computers and resolution of hardware, software and connectivity issues.',
        'Support for teachers and administrative staff with technology tools and the Lirmi educational platform.',
        'Managed and maintained the institutional website (WordPress) from 2022 to 2024.',
        'Programming and web design workshops for over 40 students (2024).',
      ],
    },
  },
  {
    role: { es: 'Práctica Profesional', en: 'Professional Internship' },
    org: 'Liceo Pablo Neruda',
    period: '2022',
    points: {
      es: ['Mantenimiento y soporte de equipos computacionales.', 'Apoyo en procesos informáticos y diseño de material gráfico institucional.', 'Participación en propuestas de soluciones digitales para el establecimiento.'],
      en: ['Computer maintenance and support.', 'Support for IT processes and design of institutional graphic material.', 'Took part in digital solution proposals for the school.'],
    },
  },
]

export const certs = [
  { name: 'IBM Java Developer', org: 'IBM / Coursera', year: '2026' },
  { name: 'IBM Full Stack Software Developer', org: 'IBM / Coursera', year: '2026' },
  { name: 'Google Cloud Digital Leader Training', org: 'Google Cloud / Coursera', year: '2026' },
]

export const t = {
  es: {
    nav: { about: 'Perfil', stack: 'Stack', projects: 'Proyectos', experience: 'Experiencia', contact: 'Contacto' },
    role: 'Técnico en Programación y Analista de Sistemas',
    headline: 'Desarrollo aplicaciones web Full Stack.',
    sub: 'Busco mi primera oportunidad como desarrollador Full Stack, en modalidad remota. Vengo del soporte TI y la enseñanza de informática, y estoy construyendo mi experiencia en desarrollo a través de proyectos propios.',
    cta1: 'Ver proyectos', cta2: 'Contactar',
    available: 'Disponible · remoto',
    aboutTitle: 'Perfil',
    about: [
      'Soy desarrollador Full Stack, Técnico en Programación y Analista de Sistemas (AIEP). Construyo aplicaciones web completas: interfaces con React y TypeScript, APIs REST con Java y Spring Boot, Node.js con Express o Python con Django y Flask, y bases de datos diseñadas según lo que cada solución necesita.',
      'Trabajo con bases de datos relacionales (PostgreSQL, MySQL) para información estructurada que exige integridad y consultas complejas, y con bases no relacionales (MongoDB) para datos flexibles y de alto volumen, como conversaciones de bots, historiales y respuestas automatizadas.',
    ],
    pillarsTitle: 'Lo que desarrollo de punta a punta',
    pillars: [
      { title: 'Frontend', desc: 'Interfaces rápidas y responsivas con React, TypeScript y Tailwind CSS: componentes reutilizables, routing, formularios y animaciones.' },
      { title: 'Backend y APIs', desc: 'APIs REST con Spring Boot, Express, Django o Flask: validación, autenticación JWT, control de acceso por roles y manejo de errores.' },
      { title: 'Datos SQL y NoSQL', desc: 'Modelado relacional en PostgreSQL y MySQL con migraciones; MongoDB para bots, historiales de conversación y respuestas automatizadas.' },
      { title: 'DevOps y Cloud', desc: 'Entornos reproducibles con Docker y Docker Compose, control de versiones con Git y despliegue en Vercel, Render, Kubernetes y OpenShift.' },
    ],
    stackTitle: 'Stack técnico',
    stackSub: 'Tecnologías que aparecen en mis proyectos y certificaciones. No clasifico mi nivel con porcentajes: lo que ves en cada proyecto es lo que hice.',
    extraTitle: 'Conocimientos adicionales',
    aiTitle: 'Desarrollo asistido por IA',
    projectsTitle: 'Proyectos',
    projectsSub: 'Proyectos en los que he aplicado mi stack tecnológico. Cada uno incluye su estado de avance y las herramientas reales utilizadas en su desarrollo.',
    planned: 'Tecnologías previstas',
    tech: 'Tecnologías',
    expTitle: 'Experiencia',
    certTitle: 'Certificaciones',
    eduTitle: 'Formación',
    edu: 'Técnico en Programación y Analista de Sistemas',
    contactTitle: 'Contacto',
    contactSub: 'Si tu equipo busca un desarrollador Full Stack, conversemos. Respondo rápido por WhatsApp, LinkedIn o el formulario.',
    email: 'Enviar correo',
    footer: 'Hecho con React, Vite, Tailwind CSS y Framer Motion.',
    theme: 'Cambiar tema', lang: 'Cambiar idioma',
  },
  en: {
    nav: { about: 'Profile', stack: 'Stack', projects: 'Projects', experience: 'Experience', contact: 'Contact' },
    role: 'Programming Technician and Systems Analyst',
    headline: 'I build Full Stack web applications.',
    sub: "I'm looking for my first opportunity as a Full Stack developer, remote. I come from IT support and teaching computing, and I'm building my development experience through my own projects.",
    cta1: 'View projects', cta2: 'Get in touch',
    available: 'Open to opportunities · remote',
    aboutTitle: 'Profile',
    about: [
      "I'm a Full Stack developer, Programming Technician and Systems Analyst (AIEP). I build complete web applications: React and TypeScript interfaces, REST APIs with Java and Spring Boot, Node.js with Express or Python with Django and Flask, and databases designed around what each solution needs.",
      'I work with relational databases (PostgreSQL, MySQL) for structured data that requires integrity and complex queries, and with non-relational databases (MongoDB) for flexible, high-volume data such as bot conversations, histories and automated responses.',
    ],
    pillarsTitle: 'What I build end to end',
    pillars: [
      { title: 'Frontend', desc: 'Fast, responsive interfaces with React, TypeScript and Tailwind CSS: reusable components, routing, forms and animations.' },
      { title: 'Backend & APIs', desc: 'REST APIs with Spring Boot, Express, Django or Flask: validation, JWT authentication, role-based access control and error handling.' },
      { title: 'SQL & NoSQL data', desc: 'Relational modeling in PostgreSQL and MySQL with migrations; MongoDB for bots, conversation histories and automated responses.' },
      { title: 'DevOps & Cloud', desc: 'Reproducible environments with Docker and Docker Compose, version control with Git and deployment to Vercel, Render, Kubernetes and OpenShift.' },
    ],
    stackTitle: 'Tech stack',
    stackSub: "Technologies that appear in my projects and certifications. I don't rate my level with percentages: what you see in each project is what I did.",
    extraTitle: 'Additional knowledge',
    aiTitle: 'AI-assisted development',
    projectsTitle: 'Projects',
    projectsSub: 'Projects where I have applied my tech stack. Each one includes its progress status and the actual tools used in its development.',
    planned: 'Planned technologies',
    tech: 'Technologies',
    expTitle: 'Experience',
    certTitle: 'Certifications',
    eduTitle: 'Education',
    edu: 'Programming Technician and Systems Analyst',
    contactTitle: 'Contact',
    contactSub: "If your team is looking for a Full Stack developer, let's talk. I reply quickly via WhatsApp, LinkedIn or the form.",
    email: 'Send email',
    footer: 'Built with React, Vite, Tailwind CSS and Framer Motion.',
    theme: 'Toggle theme', lang: 'Switch language',
  },
}

export const t2 = {
  es: {
    more: 'Ver más', close: 'Cerrar', repo: 'Ver repositorio en GitHub', demo: 'Ver demo en vivo',
    noRepo: 'El repositorio aún no está publicado.', noImg: 'Capturas pendientes', stackOf: 'Tecnologías', planned: 'Tecnologías previstas',
    sticker: 'Full Stack · Remoto', note: 'Nota', gallery: 'Galería', scroll: 'Desplázate',
  },
  en: {
    more: 'View more', close: 'Close', repo: 'View repository on GitHub', demo: 'View live demo',
    noRepo: "The repository isn't public yet.", noImg: 'Screenshots pending', stackOf: 'Technologies', planned: 'Planned technologies',
    sticker: 'Full Stack · Remote', note: 'Note', gallery: 'Gallery', scroll: 'Scroll',
  },
}

export const t3 = {
  es: {
    nav: { projects: 'Proyectos', about: 'Sobre mí', stack: 'Stack', experience: 'Experiencia', education: 'Formación', contact: 'Contacto' },
    cta: 'Contáctame', chip: 'RØQUE', h1a: 'Hola, soy RØQUE.', h1b: 'Desarrollador Full Stack.',
    sub: 'Construyo aplicaciones web completas con React, Java/Spring Boot y Node.js, de la base de datos al despliegue. Diseño APIs REST seguras con autenticación JWT y roles, modelo datos en bases SQL y NoSQL, y trabajo con Docker y control de versiones en Git. Busco sumarme a un equipo de desarrollo en modalidad remota, aportando código limpio, mantenible y listo para producción.',
    start: 'Comenzar',
    avail: 'Disponible · remoto',
    aboutChip: 'SOBRE MÍ', aboutPre: 'Listo para sumar a', aboutAcc: 'tu equipo', aboutBtn: 'Hablemos', moreBtn: 'Más sobre mí',
    stats: ['Tecnologías en mi stack', 'Proyectos en este portafolio', 'Certificaciones (2026)'],
    stackChip: 'STACK', workChip: 'MIS PROYECTOS', workTitle: 'Proyectos recientes', featured: 'Proyecto destacado',
    expChip: 'TRAYECTORIA', contactChip: 'CONTACTO', ctaA: 'Trabajemos', ctaB: 'juntos',
    eduChip: 'FORMACIÓN', eduTitle: 'Formación y certificaciones', fieldTitle: 'Campo laboral', asTitle: 'Aprendizaje + Servicio',
    aiepCerts: 'Certificaciones de la carrera', onlineCerts: 'Certificaciones profesionales',
    wa: 'Escribir por WhatsApp', linkedin: 'Ver LinkedIn', waMsg: 'Hola RØQUE, vi tu portafolio y me gustaría conversar.',
    form: { name: 'Nombre', email: 'Tu correo', message: 'Mensaje', send: 'Enviar mensaje', sending: 'Enviando…',
      ok: 'Mensaje enviado. Te responderé pronto.', err: 'No se pudo enviar el mensaje. Prueba por WhatsApp o escríbeme directo al correo.' },
  },
  en: {
    nav: { projects: 'Projects', about: 'About', stack: 'Stack', experience: 'Experience', education: 'Education', contact: 'Contact' },
    cta: 'Contact me', chip: 'RØQUE', h1a: "Hi, I'm RØQUE.", h1b: 'Full Stack Developer.',
    sub: 'I build complete web applications with React, Java/Spring Boot and Node.js, from the database to deployment. I design secure REST APIs with JWT authentication and roles, model data in SQL and NoSQL databases, and work with Docker and Git version control. Looking to join a development team, remote, contributing clean, maintainable, production-ready code.',
    start: 'Get started',
    avail: 'Available · remote',
    aboutChip: 'ABOUT ME', aboutPre: 'Ready to join', aboutAcc: 'your team', aboutBtn: "Let's talk", moreBtn: 'More about me',
    stats: ['Technologies in my stack', 'Projects in this portfolio', 'Certifications (2026)'],
    stackChip: 'STACK', workChip: 'MY WORK', workTitle: 'Recent projects', featured: 'Featured project',
    expChip: 'BACKGROUND', contactChip: 'CONTACT', ctaA: "Let's work", ctaB: 'together',
    eduChip: 'EDUCATION', eduTitle: 'Education and certifications', fieldTitle: 'Career field', asTitle: 'Learning + Service',
    aiepCerts: 'Program certifications', onlineCerts: 'Professional certifications',
    wa: 'Message on WhatsApp', linkedin: 'View LinkedIn', waMsg: "Hi RØQUE, I saw your portfolio and I'd like to talk.",
    form: { name: 'Name', email: 'Your email', message: 'Message', send: 'Send message', sending: 'Sending…',
      ok: "Message sent. I'll get back to you soon.", err: "The message couldn't be sent. Try WhatsApp or email me directly." },
  },
}

export const education = {
  inst: 'AIEP',
  period: '2019 – 2022',
  degree: {
    es: 'Técnico de Nivel Superior en Programación y Análisis de Sistemas',
    en: 'Higher-Level Technician in Programming and Systems Analysis',
  },
  profile: {
    es: 'Técnico de nivel superior preparado para participar en todo el ciclo de desarrollo de software: análisis de requerimientos, diseño, construcción, pruebas e implementación de soluciones. La carrera tiene un fuerte componente práctico, orientado a las competencias para el trabajo.',
    en: 'Higher-level technician trained for the whole software development cycle: requirements analysis, design, construction, testing and implementation of solutions. The program has a strong practical component, focused on job-ready skills.',
  },
  field: {
    es: 'Empresas y organizaciones que operan con plataformas informáticas y requieren diseño, desarrollo, implementación y evaluación de software y sistemas de información. También permite emprender en consultoría o servicios TIC.',
    en: 'Companies and organizations that run on IT platforms and need software and information systems designed, developed, implemented and evaluated. It also allows starting your own IT consulting or services business.',
  },
  as: {
    es: 'La formación incluye un módulo de Aprendizaje + Servicio (A+S), que combina lo aprendido en la especialidad con trabajo en la comunidad.',
    en: 'The curriculum includes a Learning + Service (A+S) module, which combines what is learned in the specialty with work in the community.',
  },
  certs: [
    { name: { es: 'Soporte de Hardware y Software', en: 'Hardware and Software Support' }, desc: { es: 'Habilita para realizar soporte de sistemas computacionales.', en: 'Qualifies to provide support for computer systems.' } },
    { name: { es: 'Programación Básica de Software', en: 'Basic Software Programming' }, desc: { es: 'Habilita para desarrollar software básico según requerimientos, usando el lenguaje Java.', en: 'Qualifies to develop basic software to requirements, using Java.' } },
    { name: { es: 'Programación de Aplicaciones Web', en: 'Web Application Programming' }, desc: { es: 'Habilita para desarrollar aplicaciones web.', en: 'Qualifies to develop web applications.' } },
    { name: { es: 'Calidad de Software', en: 'Software Quality' }, desc: { es: 'Habilita para diseñar pruebas de funcionamiento de software.', en: 'Qualifies to design software functional tests.' } },
  ],
  next: {
    title: { es: 'Ingeniería en Informática', en: 'Computer Engineering' },
    tag: { es: 'Confirmado', en: 'Confirmed' },
    text: { es: 'Continúo mi formación con la Ingeniería en Informática en AIEP, sobre la base de mi título técnico.', en: 'I am continuing my studies with a Computer Engineering degree at AIEP, building on my technical degree.' },
  },
}
/** Contenido del modal "Más sobre mí". */
export const aboutMore = {
  es: {
    title: 'Más sobre mí',
    intro: 'Disfruto construir soluciones completas: entender el problema, modelar los datos y llevar la aplicación hasta producción. Busco un equipo donde pueda aportar desde el primer día y seguir creciendo como desarrollador.',
    strengthsTitle: 'Fortalezas',
    strengths: [
      { title: 'Alto rendimiento', desc: 'Soluciones informáticas eficientes, enfocadas en resolver el problema real con calidad.' },
      { title: 'Trabajo bajo presión', desc: 'Mantengo el foco y el orden ante plazos ajustados e incidencias urgentes.' },
      { title: 'Resiliencia', desc: 'Ante errores y bloqueos analizo, ajusto y sigo avanzando hasta resolver.' },
    ],
    softTitle: 'Habilidades blandas',
    soft: [
      { title: 'Trabajo en equipo', desc: 'Colaboro con otros roles, comparto conocimiento y sumo al objetivo común.' },
      { title: 'Buen comunicador', desc: 'Explico temas técnicos con claridad, tanto a equipos técnicos como a usuarios.' },
      { title: 'Paciencia', desc: 'Depuro con método y acompaño a usuarios y compañeros sin perder la calma.' },
    ],
    growthTitle: 'En qué estoy mejorando',
    growth: [
      { title: 'Experiencia en equipo de desarrollo', desc: 'Mi práctica viene de proyectos propios y académicos; quiero crecer con code reviews y metodologías ágiles.' },
      { title: 'Testing automatizado', desc: 'Estoy reforzando pruebas unitarias y de integración para entregar código más confiable.' },
      { title: 'Perfeccionismo', desc: 'Tiendo a pulir detalles; me apoyo en prioridades y plazos claros para entregar a tiempo.' },
    ],
    aiTitle: 'Desarrollo asistido por IA',
    ai: 'Uso Claude, DeepSeek y OpenAI Codex para acelerar el desarrollo. Reviso y entiendo todo lo que integro.',
    lookingTitle: 'Qué busco',
    looking: 'Un rol Full Stack en un equipo de desarrollo, en modalidad remota, donde pueda aportar en frontend, backend y bases de datos.',
    close: 'Cerrar',
  },
  en: {
    title: 'More about me',
    intro: 'I enjoy building complete solutions: understanding the problem, modeling the data and taking the application all the way to production. I am looking for a team where I can contribute from day one and keep growing as a developer.',
    strengthsTitle: 'Strengths',
    strengths: [
      { title: 'High performance', desc: 'Efficient IT solutions, focused on solving the real problem with quality.' },
      { title: 'Works under pressure', desc: 'I stay focused and organized under tight deadlines and urgent incidents.' },
      { title: 'Resilience', desc: 'When facing errors and blockers I analyze, adjust and keep going until it is solved.' },
    ],
    softTitle: 'Soft skills',
    soft: [
      { title: 'Teamwork', desc: 'I collaborate with other roles, share knowledge and work toward the common goal.' },
      { title: 'Strong communicator', desc: 'I explain technical topics clearly, to both technical teams and users.' },
      { title: 'Patience', desc: 'I debug methodically and support users and teammates without losing my calm.' },
    ],
    growthTitle: "What I'm improving",
    growth: [
      { title: 'Development team experience', desc: 'My practice comes from personal and academic projects; I want to grow through code reviews and agile methods.' },
      { title: 'Automated testing', desc: 'I am strengthening unit and integration testing to deliver more reliable code.' },
      { title: 'Perfectionism', desc: 'I tend to polish details; I rely on clear priorities and deadlines to deliver on time.' },
    ],
    aiTitle: 'AI-assisted development',
    ai: 'I use Claude, DeepSeek and OpenAI Codex to speed up development. I review and understand everything I integrate.',
    lookingTitle: 'What I am looking for',
    looking: 'A Full Stack role in a development team, remote, where I can contribute across frontend, backend and databases.',
    close: 'Close',
  },
}
