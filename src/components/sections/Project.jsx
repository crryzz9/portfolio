import { useState } from 'react'
import { projects } from '../../data/projects'
import { ProjectDialog } from '../ProjectDialog'
import { ProjectLinks, ProjectStatus, TechTags } from '../ProjectParts'

export const Project = ({ lang }) => {
	const texts = {
		en: {
			title: 'Projects',
			inProgress: 'In development',
			details: 'View details',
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
			details: 'Ver detalle',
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
						return (
							<li key={project.id} className={size}>
								{/* La imagen también abre el detalle con el ratón; con teclado se usa el botón "Ver detalle" */}
								<div onClick={() => setSelected(project)} className="group cursor-pointer">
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
											<div aria-hidden="true" className="flex size-full items-end bg-gradient-to-br from-blue-600 to-purple-700 p-6 md:p-12 text-left transition-transform duration-500 group-hover:scale-[1.03]">
												<span className={`font-bold leading-none tracking-tight text-balance text-white ${project.featured ? 'text-5xl md:text-9xl' : 'text-4xl md:text-7xl'}`}>{text.name}</span>
											</div>
										)}
									</div>
								</div>

								<div className="mt-8 md:mt-10 grid gap-5 md:grid-cols-2 md:gap-12">
									<div data-slide="-120">
										{project.inProgress && <ProjectStatus label={t.inProgress} />}
										<h3 className={`mt-2 font-bold tracking-tight text-balance ${project.featured ? 'text-4xl md:text-5xl' : 'text-3xl md:text-4xl'}`}>{text.name}</h3>
									</div>
									<div data-slide="120">
										<p className="text-lg text-gray-200 text-pretty">{text.summary}</p>
										<div className="mt-5"><TechTags tech={project.tech} /></div>
										<div className="mt-7 flex flex-wrap gap-3">
											<button
												type="button"
												onClick={() => setSelected(project)}
												aria-label={`${t.details}: ${text.name}`}
												className="cursor-pointer rounded-full bg-blue-600 px-6 py-3 font-semibold transition-colors hover:bg-blue-800"
											>
												{t.details}
											</button>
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
