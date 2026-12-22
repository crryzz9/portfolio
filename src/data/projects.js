// Único sitio donde se editan los proyectos. El orden del array es el orden en la web.
// - image: null muestra una imagen provisional. Con captura (16:10, en public/projects):
//   { src: '/projects/nombre.webp', alt: { en: '…', es: '…' } }
// - gallery: lista de capturas con ese mismo formato, para la ventana de detalle.
// - demo y repos: solo se muestran los botones que tengan enlace.
// - problem, work y decision son opcionales: si falta uno, ese apartado no aparece.
export const projects = [
  {
    id: 'enjoy-the-blue',
    featured: true,
    inProgress: true,
    tech: ['HTML', 'CSS', 'JavaScript', 'GSAP', 'EmailJS'],
    repos: [],
    demo: null,
    image: null,
    gallery: [],
    en: {
      name: 'Enjoy the Blue',
      summary: 'A custom website for a travel agency that runs small-group trips.',
      problem: 'The agency needed to present its trips in Spanish and English and receive requests, without selling or taking payments online.',
      work: 'The trip catalogue, the pages with each day-by-day itinerary, both language versions, the scroll animations and the form that emails each request.',
      decision: 'The site has no framework and no build step: it is plain HTML, CSS and JavaScript, so it runs on any static hosting. If the email service fails, the form opens the visitor’s mail app with the request already written.',
    },
    es: {
      name: 'Enjoy the Blue',
      summary: 'Web a medida para una agencia de viajes organizados en grupos reducidos.',
      problem: 'La agencia necesitaba enseñar sus viajes en castellano e inglés y recibir solicitudes, sin vender ni cobrar online.',
      work: 'El catálogo de viajes, las fichas con el itinerario día a día, las dos versiones de idioma, las animaciones al hacer scroll y el formulario que envía cada solicitud por email.',
      decision: 'La web no usa framework ni necesita compilarse: es HTML, CSS y JavaScript, así que funciona en cualquier hosting estático. Si falla el servicio de email, el formulario abre el correo del visitante con la solicitud ya escrita.',
    },
  },
  {
    id: 'incidencias',
    inProgress: true,
    tech: ['Laravel', 'Blade', 'Livewire', 'SQL'],
    repos: [],
    demo: null,
    image: null,
    gallery: [],
    en: {
      name: 'Incident management panel',
      summary: 'An internal panel for managing incidents at a logistics company.',
      work: 'A panel connected to an existing database and to an external web service.',
      decision: 'The existing database is used in read-only mode: the panel consults its data without modifying it.',
    },
    es: {
      name: 'Panel de gestión de incidencias',
      summary: 'Panel interno para gestionar incidencias en una empresa de logística.',
      work: 'Un panel conectado a una base de datos existente y a un webservice externo.',
      decision: 'La base de datos existente se usa en modo solo consulta: el panel lee sus datos sin modificarlos.',
    },
  },
  {
    id: 'kakapos',
    inProgress: true,
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Docker', 'Tailwind CSS', 'GSAP'],
    repos: [
      { label: 'Frontend', url: 'https://github.com/crryzz9/frontend_kakapos' },
      { label: 'Backend', url: 'https://github.com/crryzz9/backend_kakapos' },
    ],
    demo: null,
    image: null,
    gallery: [],
    en: {
      name: 'Kakapos',
      summary: 'A full stack merchandising e-commerce, built during my vocational training in web development (DAW).',
      problem: 'Building an online shop from end to end, with a separate frontend and API, and writing down the reasons behind each decision.',
      work: 'The React frontend and the REST API: catalogue, sign-up and login, and a cart per user that checks stock. I documented the choice of MongoDB with Docker and the split into two repositories as ADRs.',
      decision: 'Each session refresh token works only once and is stored as a hash. If someone reuses an old one, all of that user’s sessions are closed.',
    },
    es: {
      name: 'Kakapos',
      summary: 'E-commerce full stack de merchandising, proyecto del ciclo de DAW.',
      problem: 'Construir una tienda online de principio a fin, con frontend y API separados, y dejar por escrito el porqué de las decisiones.',
      work: 'El frontend en React y la API REST: catálogo, registro e inicio de sesión, y un carrito por usuario que comprueba el stock. Documenté con ADR la elección de MongoDB con Docker y la separación en dos repositorios.',
      decision: 'Cada token de renovación de sesión sirve una sola vez y se guarda como hash. Si alguien reutiliza uno antiguo, se cierran todas las sesiones de ese usuario.',
    },
  },
  {
    id: 'facturas',
    inProgress: true,
    tech: ['PHP', 'Python'],
    repos: [],
    demo: null,
    image: null,
    gallery: [],
    en: {
      name: 'Invoice dashboard',
      summary: 'A monthly invoice dashboard with Excel download and email delivery.',
      work: 'The monthly dashboard, the Excel download and the email delivery.',
    },
    es: {
      name: 'Dashboard de facturas',
      summary: 'Dashboard mensual de facturas con descarga en Excel y envío por correo.',
      work: 'El dashboard mensual, la descarga en Excel y el envío por correo.',
    },
  },
]
