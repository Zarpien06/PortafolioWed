export const site = 'https://oscarcruzdev.netlify.app'
export const links = {
  github: 'https://github.com/Zarpien06',
  linkedin: 'https://www.linkedin.com/in/oscarcruz-dev/',
  credly: 'https://www.credly.com/users/oscar-cruz.bacef29c/badges/credly',
  email: 'oscarcruzsena2006@gmail.com',
}

export const languages = ['es', 'en']
export const alternate = (lang) => (lang === 'es' ? 'en' : 'es')
export const translator = (lang) => (es, en) => (lang === 'es' ? es : en)
export const home = (lang) => (lang === 'es' ? '/' : '/en/')
export const archive = (lang) => (lang === 'es' ? '/proyectos/' : '/en/projects/')
export const policy = (lang) => (lang === 'es' ? '/privacidad/' : '/en/privacy/')
export const cv = (lang) => '/oscar-cruz-' + lang + '.pdf'
export const pathFor = (lang, key) => {
  if (key === 'home') return home(lang)
  if (key === 'archive') return archive(lang)
  if (key === 'policy') return policy(lang)
  if (key === 'evolution') return lang === 'es' ? '/evolucion/' : '/en/journey/'
  if (key.startsWith('note-')) return (lang === 'es' ? '/notas/' : '/en/notes/') + key.slice(5) + '/'
  if (key === 'demo') return home(lang) + 'demo/pos/'
  if (key === '404') return '/404.html'
  return archive(lang) + key + '/'
}

export const certificates = [
  ['Calidad en el desarrollo de software', 'SENA', '2026-10'],
  ['Junior Cybersecurity Analyst Career Path', 'Cisco', '2026-12'],
  ['Data Analytics Essentials', 'Cisco', '2026-12'],
  ['Introduction to Modern AI', 'Cisco', '2026-12'],
  ['Introduction to Data Science', 'Cisco', '2026-12'],
  ['Cyber Threat Management', 'Cisco', '2026-12'],
  ['Network Defense', 'Cisco', '2026-12'],
  ['Endpoint Security', 'Cisco', '2026-11'],
  ['Introduction to Cybersecurity', 'Cisco Networking Academy', '2026-11'],
  ['AI + FOUNDATION', 'Intelligent Training', '2026-11'],
  ['Crear un sitio web con WordPress. Alojamiento y subdominio gratuitos', 'Guided Projects', '2024-01'],
  ['Análisis del rendimiento de la empresa mediante ratios', 'Guided Projects', '2024-01'],
]

export function profile(lang) {
  const t = translator(lang)
  return {
    role: t('Desarrollador Full Stack', 'Full Stack Developer'),
    intro: t(
      'En Grupo Planeta desarrollo aplicaciones con React, Flutter y Python. Para la FILBo creé una app que permite trasladar libros entre stands incluso sin conexión.',
      'I build apps with React, Flutter and Python at Grupo Planeta. For the Bogotá International Book Fair, I built an app to transfer books between stands, even offline.',
    ),
    degree: t(
      'Tecnólogo en Análisis y Desarrollo de Software',
      'Technologist in Software Analysis and Development',
    ),
    dates: t('Abr 2024 – Jul 2026', 'Apr 2024 – Jul 2026'),
    jobs: [
      {
        role: t('Auxiliar de sistemas', 'IT Assistant'),
        company: 'Grupo Planeta',
        date: t('Sep 2026 – Actualidad', 'Sep 2026 – Present'),
        text: t(
          'Participo en la modernización del punto de venta para ferias con Laravel, React y C#. Desarrollo herramientas de inventario, soporte y producción para Editorial Planeta Colombiana y administro servicios en Linux.',
          'I help modernize the point of sale for book fairs with Laravel, React and C#. I build inventory, support and production tools at Editorial Planeta Colombiana and manage Linux services.',
        ),
        projects: ['pos', 'activos-ti', 'inventario', 'produccion'],
      },
      {
        role: t('Practicante de sistemas', 'IT Intern'),
        company: 'Grupo Planeta',
        date: t('Ene – jul 2026 · 7 meses', 'Jan – Jul 2026 · 7 months'),
        text: t(
          'Desarrollé la app de traspasos para la FILBo. En la app del datáfono en Flutter ajusté promociones, validaciones de pagos con tarjeta y sincronización. También automaticé informes de cartera para Colombia y Perú.',
          'I built a stock transfer app for the Bogotá International Book Fair. I updated promotion rules, card payment checks and synchronization in the Flutter payment terminal app, and automated receivables reports for Colombia and Peru.',
        ),
        projects: ['traspasos', 'datafono', 'cartera'],
      },
      {
        role: t('Asesor de ventas', 'Sales Associate'),
        company: 'Ennycapez',
        date: '2023',
        text: t(
          'Atendí clientes, manejé la caja y llevé el inventario de una tienda de mascotas. Ahí conocí de primera mano el trabajo que hoy simplifico con software.',
          'I served customers, operated the register and tracked stock at a pet shop. It gave me a firsthand look at the work I now simplify with software.',
        ),
        projects: [],
      },
    ],
    skills: [
      [
        'Frontend',
        'React · TypeScript · JavaScript · HTML5 · CSS3 · Tailwind CSS · Vite · Inertia.js · ECharts',
      ],
      ['Backend', 'Python · Flask · FastAPI · Node.js · PHP · Laravel · C# · .NET · REST'],
      [t('Desarrollo móvil', 'Mobile development'), 'Flutter · Dart · Riverpod · SQLite · Offline-first'],
      [
        t('Datos y análisis', 'Data and analytics'),
        'MySQL · PostgreSQL · Supabase · ODBC · SQL Workbench · Power BI · Excel',
      ],
      [
        t('Infraestructura e IA', 'Infrastructure and AI'),
        'Linux · Docker · Apache · Git · GitHub · Netlify · Render · Ollama · Qwen',
      ],
      [
        t('Diseño y calidad', 'Design and QA'),
        'UML · IEEE 830 · 3NF · Postman · Gitleaks · StarUML · Visual Paradigm · Trello',
      ],
    ],
    focus: [
      [
        t('Aplicaciones sin conexión', 'Offline apps'),
        t(
          'Uso Flutter y SQLite para guardar movimientos de inventario cuando falla la red y sincronizarlos después.',
          'I use Flutter and SQLite to record inventory changes during outages and sync them later.',
        ),
        'traspasos',
      ],
      [
        t('Sistemas de venta', 'Point of sale'),
        t(
          'Integro la interfaz de caja en React con Laravel y un agente en C# que conecta los periféricos.',
          'I connect a React checkout interface to Laravel and a C# agent that handles checkout hardware.',
        ),
        'pos',
      ],
      [
        t('Automatización de informes', 'Report automation'),
        t(
          'Con Python y SQL preparo informes de cartera y compruebo que los saldos coincidan antes del cierre.',
          'I use Python and SQL to prepare receivables reports and check balances before month-end close.',
        ),
        'cartera',
      ],
    ],
  }
}

export function policies(lang) {
  const t = translator(lang)
  return [
    [
      t('Privacidad y contacto', 'Privacy and contact'),
      t(
        'Este portafolio personal de Oscar Cruz presenta mi trabajo profesional. No pide crear una cuenta ni recoge mensajes mediante formularios. Si me escribes, uso los datos que decidas compartir para responder a tu consulta. Evita enviar información confidencial.',
        'This personal portfolio presents my professional work. It does not require an account or collect form submissions. If you contact me, I use the information you share to reply. Please avoid sending confidential information.',
      ),
    ],
    [
      t('Preferencias y cookies', 'Preferences and cookies'),
      t(
        'El sitio guarda el tema que eliges en el almacenamiento local del navegador. El idioma depende de la dirección de la página. Puedes borrar el tema eliminando los datos del sitio en tu navegador. No he instalado cookies publicitarias ni herramientas de seguimiento de visitantes.',
        'The site saves your chosen theme in local browser storage. The page URL determines the language. You can clear the theme by removing site data in your browser. I have not installed advertising cookies or visitor tracking tools.',
      ),
    ],
    [
      t('Alojamiento y sitios externos', 'Hosting and external sites'),
      t(
        'Netlify aloja las páginas y puede procesar datos técnicos de las solicitudes, como la dirección IP, para servir y proteger el sitio. Los perfiles, repositorios y servicios de correo externos aplican sus propias políticas cuando los abres.',
        'Netlify hosts these pages and may process technical request data, such as IP addresses, to deliver and protect the site. External profiles, repositories and email services apply their own policies when you open them.',
      ),
    ],
    [
      t('Uso del contenido', 'Use of content'),
      t(
        'Las descripciones de trabajo reflejan mi experiencia personal. Las ilustraciones de los proyectos son recreaciones con datos de ejemplo. Las marcas pertenecen a sus titulares y cada repositorio se rige por su licencia. No hablo en nombre de mi empleador.',
        'Descriptions of my work reflect my own experience. Project illustrations are mockups with sample data. Trademarks belong to their owners and each repository is subject to its own license. I do not speak on behalf of my employer.',
      ),
    ],
    [
      t('Solicitudes sobre tus datos', 'Requests about your data'),
      t(
        'Para consultar, corregir o pedir que elimine los datos que me hayas enviado por correo, escríbeme al contacto que aparece abajo. Conservo los mensajes mientras los necesito para atender tu solicitud.',
        'To access, correct or request deletion of information you sent by email, contact me below. I keep messages for as long as needed to respond to your request.',
      ),
    ],
  ]
}
