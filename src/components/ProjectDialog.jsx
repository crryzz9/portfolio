import { useEffect, useRef } from 'react'
import { FiX } from 'react-icons/fi'
import { ProjectLinks, ProjectStatus, TechTags } from './ProjectParts'

export const ProjectDialog = ({ project, lang, t, onClose }) => {
	const ref = useRef(null)
	const text = project[lang]

	useEffect(() => {
		if (!ref.current.open) ref.current.showModal()
	}, [])

	return (
		<dialog
			ref={ref}
			aria-labelledby="project-dialog-title"
			onClose={onClose}
			// El contenido llena el <dialog>, así que un clic directo sobre él es un clic en el fondo
			onClick={(event) => event.target === ref.current && ref.current.close()}
			className="m-auto w-[calc(100%-2rem)] max-w-3xl max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain rounded-3xl border border-white/15 bg-gray-900 text-white backdrop:bg-black/70 backdrop:backdrop-blur-sm"
		>
			<div className="p-6 md:p-10">
				<div className="flex items-start justify-between gap-4">
					<div>
						<ProjectStatus label={project.inProgress ? t.inProgress : t.finished} />
						<h3 id="project-dialog-title" className="mt-3 text-3xl md:text-5xl font-bold tracking-tight text-balance">{text.name}</h3>
					</div>
					<button
						type="button"
						onClick={() => ref.current.close()}
						aria-label={t.close}
						className="shrink-0 rounded-full border border-white/25 p-3 transition-colors hover:border-blue-400 hover:bg-white/10"
					>
						<FiX aria-hidden="true" className="text-xl" />
					</button>
				</div>

				<p className="mt-4 text-lg text-gray-200 text-pretty">{text.summary}</p>
				<div className="mt-6"><TechTags tech={project.tech} /></div>

				{['problem', 'work', 'decision'].filter((key) => text[key]).map((key) => (
					<div key={key} className="mt-8">
						<h4 className="text-xl font-bold">{t[key]}</h4>
						<p className="mt-2 text-gray-300 leading-relaxed text-pretty">{text[key]}</p>
					</div>
				))}

				{project.gallery.length > 0 && (
					<div className="mt-8 space-y-4">
						<h4 className="text-xl font-bold">{t.screenshots}</h4>
						{project.gallery.map((shot) => (
							<img key={shot.src} src={shot.src} alt={shot.alt[lang]} width="1440" height="900" loading="lazy" className="w-full h-auto rounded-xl border border-white/15" />
						))}
					</div>
				)}

				<div className="mt-8 flex flex-wrap gap-3 empty:hidden"><ProjectLinks project={project} t={t} /></div>
			</div>
		</dialog>
	)
}
