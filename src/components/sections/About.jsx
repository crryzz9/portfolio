import { useEffect, useRef } from 'react'
import { createSwapy } from 'swapy'


export default function About({ lang }) {
  const container = useRef(null)
  const swapy = useRef(null)

  const texts = {
    en: {
      who: "Who I am",
      whoText: "I'm a passionate web developer who loves building intuitive and creative user interfaces.",
      languages: "Languages",
      spoken: "Spoken",
      goals: "Goals",
      goalsText: "Become a full stack developer, work in AI-related projects, and contribute to open-source.",
      hobbies: "Hobbies",
      basketball: "🏀 Basketball",
      travel: "✈️ Travel"
    },
    es: {
      who: "Quién soy",
      whoText: "Soy un desarrollador web apasionado al que le encanta crear interfaces intuitivas y creativas.",
      languages: "Idiomas",
      spoken: "Hablados",
      goals: "Objetivos",
      goalsText: "Convertirme en desarrollador full stack, trabajar en proyectos de IA y contribuir a open-source.",
      hobbies: "Aficiones",
      basketball: "🏀 Baloncesto",
      travel: "✈️ Viajar"
    }
  }

  const t = texts[lang] || texts.en

  useEffect(() => {
    if (container.current) {
      swapy.current = createSwapy(container.current)
      swapy.current.onSwap((event) => {
        console.log("Swapped:", event)
      })
    }
    return () => {
      swapy.current?.destroy()
    }
  }, [])

return (
  <section id="about" className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-800 to-gray-700 text-white p-4 relative">
    {/* Texto "try dragging" con flecha */}
    
    <div className="absolute top-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
      <svg className="w-5 h-5 text-gray-400 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
      <p className="text-gray-400 text-sm">try dragging</p>
    </div>

    {/* Grid con ancho completo y sin gap entre columnas */}
    <div ref={container} className="grid grid-cols-1 md:grid-cols-[auto_1fr] w-full max-w-140">
      {/* Columna izquierda (divs 1 y 3 - estrechos) */}
      <div className="space-y-6">
        {/* Div 1 - Estrecho */}
        <div data-swapy-slot="a" className="rounded-3xl w-48">
          <div data-swapy-item="a" className="bg-white rounded-3xl shadow-md p-6 h-full">
            <h3 className="text-gray-500 text-sm mb-2">{t.who}</h3>
            <p className="text-blue-800 text-base font-medium">{t.whoText}</p>
          </div>
        </div>

        {/* Div 3 - Estrecho */}
        <div data-swapy-slot="c" className="rounded-3xl w-48">
          <div data-swapy-item="c" className="bg-white rounded-3xl shadow-md p-6 h-full">
            <h3 className="text-gray-500 text-sm mb-2">{t.goals}</h3>
            <p className="text-blue-800 text-base font-medium">{t.goalsText}</p>
          </div>
        </div>
      </div>

      {/* Columna derecha (divs 2 y 4 - anchos) */}
      <div className="space-y-6 pl-6"> {/* Añado padding-left para separación */}
        {/* Div 2 - Ancho */}
        <div data-swapy-slot="b" className="rounded-3xl w-full">
          <div data-swapy-item="b" className="bg-gray-100 rounded-3xl shadow-md p-6 h-full">
            <div className="flex justify-between text-gray-500 text-sm">
              <span>{t.languages}</span>
              <span>{t.spoken}</span>
            </div>
            <div className="text-center text-blue-800 text-2xl font-bold mt-4">
              English, Spanish, Catalan
            </div>
          </div>
        </div>

        {/* Div 4 - Ancho */}
        <div data-swapy-slot="d" className="rounded-3xl w-full">
          <div data-swapy-item="d" className="bg-white rounded-3xl shadow-md p-6 h-full">
            <h3 className="text-gray-500 text-sm mb-2">{t.hobbies}</h3>
            <p className="text-blue-800 text-xl font-bold">{t.basketball}</p>
            <p className="text-blue-800 text-xl font-bold">{t.travel}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
)
}