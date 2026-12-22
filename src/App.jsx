import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'
import './index.css'
import { VscBriefcase, VscCode, VscHome, VscMail, VscPerson } from 'react-icons/vsc'

import { useScrollAnimations } from './useScrollAnimations'
import { LoadingScreen } from './components/LoadingScreen'
import { Navbar } from './components/Navbar'
import Dock from './components/Dock'
import { Home } from './components/sections/Home'
import About from './components/sections/About' // ✅ Importació correcta si uses export default
import { Project } from './components/sections/Project'
import { Experience } from './components/sections/Experience'
import { Contact } from './components/sections/Contact'

// El navegador puede tener el almacenamiento bloqueado: entonces simplemente no se recuerda
const read = (storage, key) => {
  try { return window[storage].getItem(key) } catch { return null }
}
const save = (storage, key, value) => {
  try { window[storage].setItem(key, value) } catch { /* no se recuerda */ }
}

// Idioma elegido antes o, si no hay, el del navegador
const initialLang = () => {
  const saved = read('localStorage', 'lang')
  if (saved === 'en' || saved === 'es') return saved
  return /^(es|ca|gl|eu)/.test(navigator.language) ? 'es' : 'en'
}

function App() {
  // La pantalla de carga sale una vez por visita, no en cada recarga
  const [isLoaded, setIsLoaded] = useState(() => read('sessionStorage', 'loaded') === '1')
  const [lang, setLang] = useState(initialLang)

  const [active, setActive] = useState('home')
  const mainRef = useRef(null)
  useScrollAnimations(mainRef, lang)

  // Estable: si cambiara en cada render, LoadingScreen volvería a empezar
  const handleLoaded = useCallback(() => {
    save('sessionStorage', 'loaded', '1')
    setIsLoaded(true)
  }, [])

  const changeLang = (next) => {
    save('localStorage', 'lang', next)
    setLang(next)
  }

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
    en: { home: 'Home', about: 'About', projects: 'Projects', experience: 'Experience', contact: 'Contact' },
    es: { home: 'Inicio', about: 'Sobre mí', projects: 'Proyectos', experience: 'Experiencia', contact: 'Contacto' },
  }
  const t = texts[lang] || texts.en

  const items = [
    { icon: <VscHome size={18} />, id: 'home', label: t.home },
    { icon: <VscPerson size={18} />, id: 'about', label: t.about },
    { icon: <VscCode size={18} />, id: 'projects', label: t.projects },
    { icon: <VscBriefcase size={18} />, id: 'experience', label: t.experience },
    { icon: <VscMail size={18} />, id: 'contact', label: t.contact },
  ]

  return (
    <>
      {!isLoaded && <LoadingScreen onComplete={handleLoaded} />}
      <div className={`min-h-screen transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"} bg-black text-gray-200`}>
        <Navbar items={items} active={active} lang={lang} setLang={changeLang} />
        <main ref={mainRef} className="overflow-x-clip">
        <Home lang={lang} isLoaded={isLoaded} />
        <About lang={lang} /> {/* ✅ Aquí afegeixes la secció */}
        <Project lang={lang} />
        <Experience lang={lang} />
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