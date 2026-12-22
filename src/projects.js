import { translator } from './content.js'

// Only include repositories intended for public viewing. Never derive links from private names.
export function getProjects(lang) {
  const t = translator(lang)
  return [
    {
      id: 'traspasos',
      type: 'mobile',
      work: true,
      title: t('Traspasos FILBo', 'FILBo Transfers'),
      tools: ['Flutter', 'Riverpod', 'SQLite', 'REST'],
      summary: t(
        'Una app para mover libros entre stands, incluso cuando se pierde la conexión.',
        'An app for moving books between stands, even when the connection drops.',
      ),
      problem: t(
        'Durante la Feria Internacional del Libro de Bogotá, los equipos necesitan trasladar libros entre puntos de venta. Esperar a recuperar la señal después de cada escaneo interrumpe la atención.',
        'At the Bogotá International Book Fair, staff need to move books between sales stands. Waiting for a network signal after every scan would interrupt service.',
      ),
      approach: t(
        'Diseñé un flujo en Flutter para seleccionar el origen y el destino, escanear libros y confirmar el movimiento. SQLite conserva el registro en el dispositivo y una cola sincroniza los pendientes con la API al recuperar la conexión.',
        'I designed a Flutter flow for choosing two stands, scanning books and confirming the transfer. SQLite stores the record on the device and a queue sends pending transfers to the API when connectivity returns.',
      ),
      result: t(
        'El operador puede imprimir el comprobante en el stand y volver a imprimirlo sin crear otro movimiento.',
        'Staff can print a receipt at the stand and reprint it without creating another transfer.',
      ),
    },
    {
      id: 'activos-ti',
      type: 'web',
      work: true,
      title: t('Gestión de activos TI', 'IT Asset Management'),
      tools: ['Python', 'Flask', 'Supabase', 'PostgreSQL'],
      summary: t(
        'Inventario, asignaciones y soporte técnico en el historial de cada equipo.',
        'Inventory, assignments and support in one timeline for every device.',
      ),
      problem: t(
        'Para prestar soporte importa saber quién tiene un equipo, qué cambios ha tenido y si sigue en garantía. Consultar cada dato por separado complica una devolución o una reparación.',
        'Support staff need to know who has a device, what has changed and whether it is under warranty. Looking up each fact separately makes returns and repairs harder.',
      ),
      approach: t(
        'Desarrollé una ficha que reúne los movimientos, el responsable, la garantía y los tickets. Incorporé filtros por persona y área, registro de devoluciones y exportación a Excel.',
        'I built a device record that brings together transfers, assignees, warranties and tickets. I added filters by person and department, a returns flow and Excel exports.',
      ),
      result: t(
        'Al recibir un equipo, el área de TI puede consultar su historial y registrar si queda disponible o pasa a reparación.',
        'When a device comes back, IT can review its history and record whether it is ready for use or needs repair.',
      ),
    },
    {
      id: 'leyya',
      type: 'data',
      title: 'LeyYa Radar',
      tools: ['React', 'Vite', 'Python', 'SECOP II'],
      summary: t(
        'Seguimiento de oportunidades de contratación pública en Colombia con datos de SECOP II.',
        'Tracking public procurement opportunities in Colombia using SECOP II data.',
      ),
      problem: t(
        'Encontrar convocatorias relevantes exige volver a consultar las publicaciones de contratación pública y distinguir los procesos nuevos de los ya revisados.',
        'Finding relevant opportunities means revisiting public procurement listings and distinguishing new calls from items already reviewed.',
      ),
      approach: t(
        'Desarrollé LeyYa Colombia en React como plataforma de orientación jurídica. Para el radar, programé en Python la consulta de información pública de SECOP II. Separé la actualización de datos de la experiencia de consulta.',
        'I built LeyYa Colombia in React as a public legal information platform. For the radar I scheduled a Python process to check public SECOP II information. Data updates run independently of the browsing experience.',
      ),
      result: t(
        'El radar sirve como punto de partida para identificar oportunidades y revisar los detalles en la fuente oficial.',
        'The radar provides a starting point for identifying opportunities and checking the official source for details.',
      ),
      demo: 'https://leyya-colombia.netlify.app/',
      siteLabel: t('Ver LeyYa Colombia', 'Visit LeyYa Colombia'),
    },
    {
      id: 'cartera',
      type: 'data',
      work: true,
      title: t('Cartera Colombia y Perú', 'Receivables in Colombia and Peru'),
      tools: ['PHP', 'MySQL', 'Python', 'Excel'],
      summary: t(
        'Automatización y validación de informes mensuales de cartera para dos países.',
        'Automating and validating monthly receivables reports for two countries.',
      ),
      problem: t(
        'El cierre mensual requiere conciliar saldos provenientes de varias fuentes y distinguir las reglas de fechas y moneda de cada país.',
        'Month-end reporting involves reconciling balances from multiple sources under different date and currency rules for each country.',
      ),
      approach: t(
        'Mantuve módulos de cartera, corregí errores de cálculo y trabajé en la generación de informes. Incorporé controles sobre los anticipos, los vencimientos y las conversiones de moneda.',
        'I maintained receivables modules, fixed calculation errors and worked on report generation. I added checks for advance payments, due dates and currency conversions.',
      ),
      result: t(
        'Los controles permiten identificar diferencias entre los saldos y los informes antes de entregar el cierre.',
        'These checks help flag differences between balances and reports before month-end delivery.',
      ),
    },
    {
      id: 'produccion',
      type: 'web',
      work: true,
      title: t('Producción editorial', 'Book Production'),
      tools: ['React', 'Node.js', 'MySQL'],
      summary: t(
        'Seguimiento de libros, reimpresiones y plazos de entrega a lo largo de la producción.',
        'Tracking books, reprints and deadlines across the production process.',
      ),
      problem: t(
        'Una reimpresión comparte información con el libro original, pero puede tener una cubierta, una imprenta y un calendario distintos.',
        'A reprint shares information with the original book but can have a different cover, printer and schedule.',
      ),
      approach: t(
        'Trabajé en un modelo que relaciona cada tiraje con sus especificaciones, documentos y fechas. La interfaz permite comparar el plazo previsto con el tiempo real de cada etapa.',
        'I worked on a model linking each print run to its specifications, documents and dates. The interface compares planned and actual time for each stage.',
      ),
      result: t(
        'El diseño permite consultar cada tiraje por separado y detectar en qué etapa cambió el plazo de entrega.',
        'The design lets the team look up each print run separately and identify where the delivery schedule changed.',
      ),
    },
    {
      id: 'inventario',
      type: 'mobile',
      work: true,
      title: t('Inventario físico', 'Physical Inventory'),
      tools: ['Flutter', 'Dart', 'SQLite', 'Excel'],
      summary: t(
        'Conteo de existencias con lectores portátiles y exportación de resultados.',
        'Stock counts on handheld scanners with exportable results.',
      ),
      problem: t(
        'Los recorridos de bodega pueden durar más de una jornada e incluir zonas sin acceso a la red.',
        'A warehouse count can span several shifts and include areas without network access.',
      ),
      approach: t(
        'Separé el escaneo y la persistencia local de la consolidación. El personal de bodega puede registrar lecturas en el dispositivo y generar archivos de conteo para la revisión posterior.',
        'I separated scanning and local storage from consolidation. Warehouse staff can record scans on the device and export counts for review.',
      ),
      result: t(
        'El conteo continúa en zonas sin cobertura y el equipo dispone de un registro para contrastar las existencias.',
        'Counting can continue without coverage, leaving a record for inventory reconciliation.',
      ),
    },
    {
      id: 'pos',
      type: 'web',
      work: true,
      title: t('Punto de venta en ferias', 'Book Fair Point of Sale'),
      tools: ['PHP', 'Laravel', 'MySQL', 'REST'],
      summary: t(
        'Gestión de ventas, promociones y sincronización para puntos de venta temporales.',
        'Sales, promotions and synchronization for temporary retail locations.',
      ),
      problem: t(
        'Una promoción por horario y una oferta por cantidad requieren condiciones distintas. En caja se necesita entender cuál se aplicó.',
        'Time-based offers and volume discounts have different conditions. The cashier needs to see which one was applied.',
      ),
      approach: t(
        'Trabajé en la lógica de descuentos y en la sincronización de las ventas. Probé combinaciones de cantidades y horarios para comprobar el total que ve el vendedor.',
        'I worked on discount logic and sales synchronization. I tested combinations of quantities and times to check the total shown to the seller.',
      ),
      result: t(
        'El flujo reúne el cálculo de la oferta y el registro de la venta para que el personal pueda revisar el importe durante la atención.',
        'The flow brings promotion calculations and sales records together so staff can check the amount at checkout.',
      ),
    },
    {
      id: 'fpc',
      type: 'web',
      title: 'Full Paint Cars',
      tools: ['React', 'Python', 'FastAPI', 'SQL'],
      summary: t(
        'Proyecto académico de gestión de servicios para un taller automotriz.',
        'An academic project for managing work at an auto repair shop.',
      ),
      problem: t(
        'Clientes y personal del taller necesitan consultar datos diferentes sobre un mismo servicio.',
        'Customers and shop staff need different views of the same repair.',
      ),
      approach: t(
        'Participé en el desarrollo del frontend y del backend. Modelé la relación entre vehículos, usuarios y servicios para mostrar el avance según el rol de cada persona.',
        'I contributed to both the frontend and backend, modeling vehicles, users and services to show progress according to each person’s role.',
      ),
      result: t(
        'El prototipo permite seguir una orden de servicio desde el registro del vehículo.',
        'The prototype tracks a service order from vehicle registration onward.',
      ),
    },
    {
      id: 'edumultipro',
      type: 'web',
      title: 'EduMultiPro',
      repo: 'EduMultiproWed',
      demo: 'https://edumultipro.netlify.app/',
      webgl: true,
      tools: ['React', 'Vite', 'Three.js', 'Tailwind CSS', 'Render'],
      summary: t(
        'Plataforma de gestión académica para colegios con recursos limitados, desarrollada en equipo.',
        'An academic management platform built as a team for schools with limited resources.',
      ),
      problem: t(
        'El equipo necesitaba coordinar el desarrollo de las pantallas de cursos con un backend independiente.',
        'Our team needed to coordinate course pages with an independently deployed backend.',
      ),
      approach: t(
        'Colaboré en las vistas en React, la integración de datos y las pruebas del despliegue. Usamos Trello para repartir tareas y revisar el avance.',
        'I worked on React views, data integration and deployment testing. We used Trello to assign work and review progress.',
      ),
      result: t(
        'Construimos una interfaz para navegar por los cursos y consultar el contenido de cada uno.',
        'We built an interface for browsing courses and opening their learning materials.',
      ),
    },
    {
      id: 'darkhold',
      type: 'web',
      title: 'DarkHold Volley Club',
      repo: 'clubVoleibol',
      demo: 'https://darkholdvolleyclub.netlify.app/',
      tools: ['HTML5', 'CSS3', 'JavaScript'],
      summary: t(
        'Sitio para presentar un club de voleibol desde el celular o el computador.',
        'A responsive website introducing a volleyball club.',
      ),
      problem: t(
        'El club necesitaba una presentación fácil de compartir y consultar desde las gradas o la cancha.',
        'The club needed an introduction that was easy to share and read from the stands or the court.',
      ),
      approach: t(
        'Organicé los planes, la presentación del equipo y la ubicación del club en secciones cortas. Usé JavaScript para mostrar el detalle de cada plan sin abandonar la página.',
        'I organized plans, the team introduction and the club location into short sections. I used JavaScript to show plan details without leaving the page.',
      ),
      result: t(
        'El sitio reúne la identidad deportiva del club y sus canales de contacto en una sola página.',
        'One page brings together the club’s identity and contact channels.',
      ),
    },
    {
      id: 'nexus',
      type: 'web',
      title: 'Nexus OS',
      repo: 'Nexus-os',
      demo: 'https://nexusfolds.netlify.app/',
      tools: ['React', 'Tailwind CSS', 'Vite'],
      summary: t(
        'Experimento de diseño de paneles interactivos para visualizar métricas.',
        'A design experiment with interactive dashboards for visualizing metrics.',
      ),
      problem: t(
        'Al mostrar muchos indicadores en pantalla, es fácil perder la jerarquía entre cifras y gráficos.',
        'With many indicators on screen, it is easy to lose the visual hierarchy of numbers and charts.',
      ),
      approach: t(
        'Exploré componentes reutilizables, gráficos y distintos niveles de contraste para separar la información en el panel.',
        'I explored reusable components, charts and levels of contrast to organize information in a dashboard.',
      ),
      result: t(
        'El prototipo muestra cómo reorganizar los indicadores cuando cambia el espacio disponible.',
        'The prototype demonstrates how indicators can adapt as the available space changes.',
      ),
    },
    {
      id: 'ennycapez',
      type: 'web',
      title: 'Ennycapez',
      repo: 'Ennycapez',
      demo: 'https://ennycapez.netlify.app/',
      tools: ['React', 'Tailwind CSS', 'Vite'],
      summary: t(
        'Catálogo de peces, aves y accesorios para una tienda de mascotas.',
        'A pet shop catalog for fish, birds and supplies.',
      ),
      problem: t(
        'Quien visita una tienda de mascotas por primera vez suele tener preguntas sobre productos, alimentación y cuidado antes de comprar.',
        'First-time pet shop visitors often have questions about products, food and care before making a purchase.',
      ),
      approach: t(
        'Aproveché mi experiencia en ventas para organizar la página en categorías de productos, servicios y una galería. Implementé la navegación con componentes de React.',
        'I drew on my sales experience to organize the page into product categories, services and a gallery. I built the navigation with React components.',
      ),
      result: t(
        'La demo permite recorrer el catálogo y consultar los servicios desde una misma página.',
        'Visitors can browse the catalog and explore services on a single page.',
      ),
    },
    {
      id: 'acuario',
      type: 'web',
      title: t('Acuario dimensional', 'Dimensional Aquarium'),
      repo: 'ACUARIO-DIMENSIONAL-INTERACTIVO',
      demo: 'https://acuariodimensional.netlify.app/',
      webgl: true,
      tools: ['Three.js', 'JavaScript', 'WebGL', 'CSS3'],
      summary: t(
        'Escena acuática interactiva para explorar movimiento y profundidad en el navegador.',
        'An interactive underwater scene exploring motion and depth in the browser.',
      ),
      problem: t(
        'Quería que los peces y el agua respondieran al movimiento del puntero en una escena tridimensional.',
        'I wanted fish and water to respond to pointer movement in a three-dimensional scene.',
      ),
      approach: t(
        'Construí la escena con Three.js y una cámara en perspectiva. Combiné el movimiento de los peces con ondas y burbujas animadas en CSS.',
        'I built the scene with Three.js and a perspective camera, combining fish movement with CSS ripples and bubbles.',
      ),
      result: t(
        'El acuario me permitió practicar animación web y composición en 3D con WebGL.',
        'The aquarium gave me hands-on experience with web animation and composition with WebGL.',
      ),
    },
  ]
}
