import { useState } from 'react'
import { FiLock } from 'react-icons/fi'
import { projects } from '../../data/projects'
import { ProjectDialog } from '../ProjectDialog'
import { ProjectLinks, ProjectStatus, TechTags } from '../ProjectParts'

export const Project = ({ lang }) => {
	const texts = {
		en: {
			title: 'Projects',
			inProgress: 'In development',
			finished: 'Completed',
			details: 'View details',
			internal: 'This is an internal company tool, so I can’t show screenshots or code.',
			close: 'Close',
			demo: 'View demo',
			problem: 'The problem',
			work: 'What I did',
			decision: 'A technical decision',
			screenshots: 'Screenshots',
		},
		es: {
			title: 'Proyectos',
			inProgress: 'En desarrollo',
			finished: 'Finalizado',
			details: 'Ver detalle',
			internal: 'Es una herramienta interna de empresa, así que no puedo enseñar capturas ni código.',
			close: 'Cerrar',
			demo: 'Ver demo',
			problem: 'El problema',
			work: 'Qué hice',
			decision: 'Una decisión técnica',
			screenshots: 'Capturas',
		},
	}

	const t = texts[lang] || texts.en
	const [selected, setSelected] = useState(null)

	return (
		<section id="projects" className="bg-gradient-to-b from-gray-700 to-gray-800 text-white px-5 py-28 md:py-36">
			<div className="max-w-6xl mx-auto">
				<h2 data-slide="-240" className="section-title">{t.title}</h2>

				<ul className="mt-12 space-y-28 md:space-y-40">
					{projects.map((project, index) => {
						const text = project[lang]
						// Los no destacados son más estrechos y se alternan a derecha e izquierda
						const size = project.featured ? '' : `md:w-3/4 ${index % 2 ? 'md:ml-auto' : ''}`
						const hasDetails = Boolean(text.problem || text.work || text.decision || project.gallery.length)
						return (
							<li key={project.id} className={size}>
								{/* La imagen también abre el detalle con el ratón; con teclado se usa el botón "Ver detalle" */}
								<div onClick={hasDetails ? () => setSelected(project) : undefined} className={hasDetails ? 'group cursor-pointer' : ''}>
									<div data-shot className="aspect-16/10 overflow-hidden rounded-2xl md:rounded-3xl border border-white/15 shadow-2xl">
										{project.image ? (
											<img
												src={project.image.src}
												alt={project.image.alt[lang]}
												width="1440"
												height="900"
												loading="lazy"
												className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
											/>
										) : (
											<div aria-hidden="true" className="relative flex size-full items-end bg-gradient-to-br from-blue-600 to-purple-700 p-6 md:p-12 text-left transition-transform duration-500 group-hover:scale-[1.03]">
												{project.internal && <FiLock className="absolute left-6 top-6 text-3xl text-white md:left-12 md:top-12 md:text-5xl" />}
												<span className={`font-bold leading-none tracking-tight text-balance text-white ${project.featured ? 'text-5xl md:text-9xl' : 'text-4xl md:text-7xl'}`}>{text.name}</span>
											</div>
										)}
									</div>
								</div>

								<div className="mt-8 md:mt-10 grid gap-5 md:grid-cols-2 md:gap-12">
									<div data-slide="-120">
										<ProjectStatus label={project.inProgress ? t.inProgress : t.finished} />
										<h3 className={`mt-2 font-bold tracking-tight text-balance ${project.featured ? 'text-4xl md:text-5xl' : 'text-3xl md:text-4xl'}`}>{text.name}</h3>
									</div>
									<div data-slide="120">
										<p className="text-lg text-gray-200 text-pretty">{text.summary}</p>
										{project.internal && <p className="mt-3 text-gray-300 text-pretty">{t.internal}</p>}
										<div className="mt-5"><TechTags tech={project.tech} /></div>
										<div className="mt-7 flex flex-wrap gap-3 empty:hidden">
											{hasDetails && (
												<button
													type="button"
													onClick={() => setSelected(project)}
													aria-label={`${t.details}: ${text.name}`}
													className="cursor-pointer rounded-full bg-blue-600 px-6 py-3 font-semibold transition-colors hover:bg-blue-800"
												>
													{t.details}
												</button>
											)}
											<ProjectLinks project={project} t={t} />
										</div>
									</div>
								</div>
							</li>
						)
					})}
				</ul>
			</div>

			{selected && <ProjectDialog project={selected} lang={lang} t={t} onClose={() => setSelected(null)} />}
		</section>
	)
}
