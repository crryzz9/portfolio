export const Project = ({ lang }) => {
	const texts = {
		en: {
			title: 'Projects',
			desc: 'This section is ready for your featured projects.',
		},
		es: {
			title: 'Proyectos',
			desc: 'Esta seccion esta lista para tus proyectos destacados.',
		},
	}

	const t = texts[lang] || texts.en

	return (
		<section id="projects" className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-700 to-gray-800 text-white px-6">
			<div className="max-w-2xl text-center">
				<h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
					{t.title}
				</h2>
				<p className="text-gray-300 text-lg">{t.desc}</p>
			</div>
		</section>
	)
}
