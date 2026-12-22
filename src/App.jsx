import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'
import './index.css'
import { VscCode, VscHome, VscMail, VscPerson } from 'react-icons/vsc'

import { useScrollAnimations } from './useScrollAnimations'
import { LoadingScreen } from './components/LoadingScreen'
import { Navbar } from './components/Navbar'
import Dock from './components/Dock'
import { Home } from './components/sections/Home'
import About from './components/sections/About' // ✅ Importació correcta si uses export default
import { Project } from './components/sections/Project'
import { Contact } from './components/sections/Contact'

function App() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [lang, setLang] = useState("en") // idioma per defecte

  const [active, setActive] = useState('home')
  const mainRef = useRef(null)
  useScrollAnimations(mainRef, lang)

  // Estable: si cambiara en cada render, LoadingScreen volvería a empezar
  const handleLoaded = useCallback(() => setIsLoaded(true), [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  // Marca en el menú la sección que cruza el centro de la pantalla
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.find((entry) => entry.isIntersecting)
      if (visible) setActive(visible.target.id)
    }, { rootMargin: '-50% 0px -50% 0px' })
    document.querySelectorAll('main section').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const texts = {
    en: { home: 'Home', about: 'About', projects: 'Projects', contact: 'Contact' },
    es: { home: 'Inicio', about: 'Sobre mí', projects: 'Proyectos', contact: 'Contacto' },
  }
  const t = texts[lang] || texts.en

  const items = [
    { icon: <VscHome size={18} />, id: 'home', label: t.home },
    { icon: <VscPerson size={18} />, id: 'about', label: t.about },
    { icon: <VscCode size={18} />, id: 'projects', label: t.projects },
    { icon: <VscMail size={18} />, id: 'contact', label: t.contact },
  ]

  return (
    <>
      {!isLoaded && <LoadingScreen onComplete={handleLoaded} />}
      <div className={`min-h-screen transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"} bg-black text-gray-200`}>
        <Navbar items={items} active={active} lang={lang} setLang={setLang} />
        <main ref={mainRef} className="overflow-x-clip">
        <Home lang={lang} isLoaded={isLoaded} />
        <About lang={lang} /> {/* ✅ Aquí afegeixes la secció */}
        <Project lang={lang} />
        <Contact lang={lang} />
        </main>
        <Dock
          className="md:hidden"
          items={items}
          active={active}
          panelHeight={60}
          baseItemSize={44}
          magnification={52}
        />
      </div>
    </>
  )
}

export default App