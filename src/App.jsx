import React, { useState } from 'react'
import './App.css'
import './index.css'
import { VscAccount, VscArchive, VscHome, VscSettingsGear } from 'react-icons/vsc'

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

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const items = [
    { icon: <VscHome size={18} />, label: 'Home', onClick: () => scrollToSection('home') },
    { icon: <VscArchive size={18} />, label: 'About', onClick: () => scrollToSection('about') },
    { icon: <VscAccount size={18} />, label: 'Projects', onClick: () => scrollToSection('projects') },
    { icon: <VscSettingsGear size={18} />, label: 'Contact', onClick: () => scrollToSection('contact') },
  ]

  return (
    <>
      {!isLoaded && <LoadingScreen onComplete={() => setIsLoaded(true)} />}
      <div className={`min-h-screen pb-24 transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"} bg-black text-gray-200`}>
        <Navbar lang={lang} setLang={setLang} />
        <Home lang={lang} />
        <About lang={lang} /> {/* ✅ Aquí afegeixes la secció */}
        <Project lang={lang} />
        <Contact lang={lang} />
        <Dock
          className="md:hidden"
          items={items}
          panelHeight={60}
          baseItemSize={40}
          magnification={50}
        />
      </div>
    </>
  )
}

export default App