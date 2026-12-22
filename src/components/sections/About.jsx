import { useEffect, useRef } from 'react'
import { createSwapy } from 'swapy'
import { FiArrowDown } from 'react-icons/fi'


export default function About({ lang }) {
  const container = useRef(null)
  const swapy = useRef(null)

  const texts = {
    en: {
      title: "About me",
      drag: "Try dragging the cards",
      who: "Who I am",
      whoText: "I'm a passionate full stack developer who loves building intuitive and creative web apps, from the interface to the server.",
      languages: "Languages I speak",
      languageList: "English, Spanish, Catalan",
      goals: "Goals",
      goalsText: "Work on AI-related projects and contribute to open-source.",
      hobbies: "Hobbies",
      basketball: "🏀 Basketball",
      travel: "✈️ Travel"
    },
    es: {
      title: "Sobre mí",
      drag: "Prueba a arrastrar las tarjetas",
      who: "Quién soy",
      whoText: "Soy un desarrollador full stack apasionado al que le encanta crear aplicaciones web intuitivas y creativas, de la interfaz al servidor.",
      languages: "Idiomas que hablo",
      languageList: "Inglés, español, catalán",
      goals: "Objetivos",
      goalsText: "Trabajar en proyectos de IA y contribuir a open-source.",
      hobbies: "Aficiones",
      basketball: "🏀 Baloncesto",
      travel: "✈️ Viajar"
    }
  }

  const t = texts[lang] || texts.en

  useEffect(() => {
    if (container.current) {
      swapy.current = createSwapy(container.current, {
        // En táctil hay que mantener pulsado, para poder hacer scroll sobre las tarjetas
        dragOnHold: window.matchMedia("(pointer: coarse)").matches,
      })
    }
    return () => {
      swapy.current?.destroy()
    }
  }, [])

  const card = "rounded-3xl shadow-md p-7 h-full min-h-52 flex flex-col justify-between gap-6 text-blue-800 select-none cursor-grab active:cursor-grabbing"
  const label = "text-gray-500 text-sm"

  return (
    <section id="about" className="bg-gradient-to-b from-gray-800 to-gray-700 text-white px-5 py-28 md:py-36">
      <div className="max-w-6xl mx-auto">
        <div data-slide="-240" className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="section-title">{t.title}</h2>
          <p className="flex items-center gap-2 text-gray-300">
            {t.drag}
            <FiArrowDown aria-hidden="true" />
          </p>
        </div>

        {/* Todas las tarjetas miden lo mismo para que cualquier intercambio quede equilibrado */}
        <div ref={container} className="mt-12 grid grid-cols-1 md:grid-cols-2 auto-rows-fr gap-6">
          <div data-swapy-slot="a" className="rounded-3xl">
            <div data-swapy-item="a" className={`bg-white ${card}`}>
              <h3 className={label}>{t.who}</h3>
              <p className="text-xl font-medium text-pretty">{t.whoText}</p>
            </div>
          </div>

          <div data-swapy-slot="b" className="rounded-3xl">
            <div data-swapy-item="b" className={`bg-gray-100 ${card}`}>
              <h3 className={label}>{t.languages}</h3>
              <p className="text-3xl lg:text-4xl font-bold tracking-tight text-balance">{t.languageList}</p>
            </div>
          </div>

          <div data-swapy-slot="c" className="rounded-3xl">
            <div data-swapy-item="c" className={`bg-gray-100 ${card}`}>
              <h3 className={label}>{t.goals}</h3>
              <p className="text-xl font-medium text-pretty">{t.goalsText}</p>
            </div>
          </div>

          <div data-swapy-slot="d" className="rounded-3xl">
            <div data-swapy-item="d" className={`bg-white ${card}`}>
              <h3 className={label}>{t.hobbies}</h3>
              <div className="text-3xl lg:text-4xl font-bold tracking-tight">
                <p>{t.basketball}</p>
                <p>{t.travel}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
