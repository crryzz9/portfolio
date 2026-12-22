import { FiArrowUpRight } from 'react-icons/fi'

export const Contact = ({ lang }) => {
	const texts = {
		en: {
			title: "Let's talk",
			desc: 'Have a project in mind, or want to build something together? Find me on GitHub.',
		},
		es: {
			title: '¿Hablamos?',
			desc: '¿Tienes un proyecto en mente o quieres que creemos algo juntos? Encuéntrame en GitHub.',
		},
	}

	const t = texts[lang] || texts.en

	return (
		<section id="contact" className="min-h-svh flex items-center bg-gradient-to-b from-gray-800 to-gray-900 text-white px-5 pt-28 pb-36">
			<div className="w-full max-w-6xl mx-auto">
				<h2 data-slide="-400" className="pb-[0.15em] text-[clamp(3.25rem,13vw,10rem)] font-bold leading-none tracking-[-0.04em] w-fit bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
					{t.title}
				</h2>
				<div className="mt-8 flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
					<p data-slide="200" className="max-w-xl text-xl text-gray-300 text-pretty">{t.desc}</p>
					<a
						href="https://github.com/crryzz9"
						target="_blank"
						rel="noreferrer"
						className="flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-800"
					>
						GitHub
						<FiArrowUpRight aria-hidden="true" className="text-xl" />
					</a>
				</div>
			</div>
		</section>
	)
}
