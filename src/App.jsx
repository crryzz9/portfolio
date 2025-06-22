import React, { useState } from 'react'
import './App.css'
import './index.css'

import { LoadingScreen } from './components/LoadingScreen'
import { Navbar } from './components/Navbar'
import { MobileMenu } from './components/MobileMenu'
import { Home } from './components/sections/Home'
import About from './components/sections/About' // ✅ Importació correcta si uses export default

function App() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [lang, setLang] = useState("en") // idioma per defecte

  return (
    <>
      {!isLoaded && <LoadingScreen onComplete={() => setIsLoaded(true)} />}
      <div className={`min-h-screen transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"} bg-black text-gray-200`}>
        <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} lang={lang} setLang={setLang} />
        <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} lang={lang} setLang={setLang} />
        <Home lang={lang} />
        <About lang={lang} /> {/* ✅ Aquí afegeixes la secció */}
      </div>
    </>
  )
}

export default App