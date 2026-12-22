import { experience } from '../../data/experience'

export const Experience = ({ lang }) => {
	const texts = {
		en: { title: 'Experience' },
		es: { title: 'Experiencia' },
	}

	const t = texts[lang] || texts.en

	return (
		<section id="experience" className="bg-gray-800 text-white px-5 py-28 md:py-36 md:flex md:min-h-screen md:flex-col md:justify-center">
			<div className="w-full max-w-6xl mx-auto">
				<h2 data-slide="-240" className="section-title">{t.title}</h2>

				{/* Vertical en móvil, horizontal desde md. La línea pasa por el centro de los puntos */}
				<div data-timeline className="relative mt-14 md:mt-20">
					<div aria-hidden="true" className="absolute left-[7px] top-6 bottom-0 w-0.5 bg-white/15 md:inset-x-0 md:top-[calc(8rem-1px)] md:bottom-auto md:h-0.5 md:w-auto">
						<div data-line-progress className="size-full origin-top md:origin-left bg-gradient-to-b md:bg-gradient-to-r from-blue-500 to-purple-600" />
					</div>

					<ol className="space-y-14 pl-10 md:grid md:grid-cols-3 md:gap-10 md:space-y-0 md:pl-0">
						{experience.map((item) => (
							<li key={item.id} className="relative">
								<span data-dot aria-hidden="true" className="absolute -left-10 top-4 size-4 rounded-full bg-blue-400 ring-4 ring-gray-800 md:left-0 md:top-[7.5rem]" />
								<div data-stop>
									<p aria-hidden="true" className="h-12 md:h-24 w-fit text-5xl md:text-7xl lg:text-8xl leading-none font-bold tracking-tight bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">{item.year}</p>
									<p className="mt-4 md:mt-16 font-semibold text-blue-300">{item[lang].period}</p>
									<h3 className="mt-2 text-2xl lg:text-3xl font-bold tracking-tight text-balance">{item[lang].title}</h3>
									<p className="mt-3 text-lg text-gray-300">{item.place}</p>
									{item[lang].detail && <p className="mt-1 text-gray-300">{item[lang].detail}</p>}
								</div>
							</li>
						))}
					</ol>
				</div>
			</div>
		</section>
	)
}
