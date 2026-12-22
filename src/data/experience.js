// Datos de la línea temporal de Experiencia, de más antiguo a más reciente. `detail` es opcional.
// La línea está pensada para 3 puestos: si añades más, ajusta `md:grid-cols-3` en Experience.jsx.
export const experience = [
  {
    id: 'esdi',
    year: '2024',
    place: 'ESDI, Sabadell',
    en: { period: 'Jun 2024 – Nov 2024', title: 'Technical support specialist (internship)' },
    es: { period: 'Jun. 2024 – nov. 2024', title: 'Especialista en soporte técnico (prácticas)' },
  },
  {
    id: 'events-in-blue',
    year: '2025',
    place: 'Events In Blue, Sabadell',
    en: { period: 'Jan 2025 – Dec 2025', title: 'Web developer', detail: 'Building and maintaining the website.' },
    es: { period: 'Ene. 2025 – dic. 2025', title: 'Desarrollador web', detail: 'Creación y mantenimiento de la página.' },
  },
  {
    id: 'esffera',
    year: '2026',
    place: 'Esffera Tecnologistics, Sant Quirze del Vallès',
    en: { period: 'Oct 2026 – present', title: 'Full Stack Engineer (internship)' },
    es: { period: 'Oct. 2026 – actualidad', title: 'Full Stack Engineer (prácticas)' },
  },
]
