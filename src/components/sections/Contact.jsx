import { useState } from 'react'
import { FiArrowUpRight, FiCheck, FiCopy } from 'react-icons/fi'

// Se define en .env.local (y en el hosting al publicar). Sin valor, solo se muestran los enlaces.
const EMAIL = import.meta.env.VITE_CONTACT_EMAIL

const LINKS = [
	{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/v%C3%ADctor-reig-herrera-13348b2ab' },
	{ label: 'GitHub', url: 'https://github.com/crryzz9' },
]

export const Contact = ({ lang }) => {
	const texts = {
		en: {
			title: "Let's talk",
			desc: 'Have a project in mind, or want to build something together?',
			write: 'Write with Gmail',
			copy: 'Copy email',
			copied: 'Copied',
		},
		es: {
			title: '¿Hablamos?',
			desc: '¿Tienes un proyecto en mente o quieres que creemos algo juntos?',
			write: 'Escribir con Gmail',
			copy: 'Copiar email',
			copied: 'Copiado',
		},
	}

	const t = texts[lang] || texts.en
	const [copied, setCopied] = useState(false)

	const copyEmail = async () => {
		try {
			await navigator.clipboard.writeText(EMAIL)
			setCopied(true)
			setTimeout(() => setCopied(false), 2000)
		} catch {
			// Sin permiso para copiar: el email está a la vista y se puede seleccionar
		}
	}

	const outline = 'flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-semibold text-white transition-colors hover:border-blue-400 hover:bg-white/10'

	return (
		<section id="contact" className="min-h-svh flex items-center bg-gradient-to-b from-gray-800 to-gray-900 text-white px-5 pt-28 pb-36">
			<div className="w-full max-w-6xl mx-auto">
				<h2 data-slide="-400" className="pb-[0.15em] text-[clamp(3.25rem,13vw,10rem)] font-bold leading-none tracking-[-0.04em] w-fit bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
					{t.title}
				</h2>
				<div data-slide="200" className="mt-8">
					<p className="max-w-xl text-xl text-gray-300 text-pretty">{t.desc}</p>
					{/* El email abre el programa de correo; el botón, Gmail, porque mucha gente no tiene ninguno configurado */}
					{EMAIL && (
						<a href={`mailto:${EMAIL}`} translate="no" className="mt-6 block w-fit max-w-full text-2xl md:text-4xl font-bold tracking-tight break-words underline-offset-8 hover:underline">
							{EMAIL}
						</a>
					)}
				</div>
				<div className="mt-10 flex flex-wrap gap-3">
					{EMAIL && (
						<>
							<a
								href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}`}
								target="_blank"
								rel="noreferrer"
								className="flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-800"
							>
								{t.write}
								<FiArrowUpRight aria-hidden="true" className="text-xl" />
							</a>
							<button type="button" onClick={copyEmail} className={`${outline} cursor-pointer`}>
								{copied ? <FiCheck aria-hidden="true" className="text-xl" /> : <FiCopy aria-hidden="true" className="text-xl" />}
								<span aria-live="polite">{copied ? t.copied : t.copy}</span>
							</button>
						</>
					)}
					{LINKS.map(({ label, url }) => (
						<a key={label} href={url} target="_blank" rel="noreferrer" className={outline}>
							{label}
							<FiArrowUpRight aria-hidden="true" className="text-xl" />
						</a>
					))}
				</div>
			</div>
		</section>
	)
}
