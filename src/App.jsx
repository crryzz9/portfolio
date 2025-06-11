import React, { useState } from 'react';
import './App.css'
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { MobileMenu } from './components/MobileMenu';
import { Home } from './components/sections/Home';
import { gsap } from 'gsap';

import "./index.css";

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState("en"); // <-- language state

  return (
    <>
      {!isLoaded && <LoadingScreen onComplete={() => setIsLoaded(true)} />}
      <div className={`min-h-screen transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"} bg-black text-gray-200`}>
        <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} lang={lang} setLang={setLang} />
        <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} lang={lang} setLang={setLang} />
        <Home lang={lang} />
        {/* Pass lang to other sections as needed */}
      </div>
    </>
  );
}

export default App;
