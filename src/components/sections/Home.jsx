import React, { useState, useEffect, useRef } from 'react';

export const Home = ({ lang }) => {
  const fullText = lang === "es" ? "Desarrollador Front End" : "Front End Developer";
  const [displayedText, setDisplayedText] = useState('');
  const intervalRef = useRef(null);
  const timeoutRef = useRef(null);
  const isFirstMount = useRef(true);

  useEffect(() => {
    setDisplayedText('');
    let currentIndex = 0;

    // Pongo delay solo cuando abres la página o recargas
    const delay = isFirstMount.current ? 3000 : 0; // 3 seconds

    timeoutRef.current = setTimeout(() => {
      intervalRef.current = setInterval(() => {
        setDisplayedText(fullText.slice(0, currentIndex + 1));
        currentIndex++;
        if (currentIndex === fullText.length) {
          clearInterval(intervalRef.current);
        }
      }, 100);
      // Ponemos isFirstMount a false para que no se vuelva a aplicar el delay
      isFirstMount.current = false;
    }, delay);

    return () => {
      clearInterval(intervalRef.current);
      clearTimeout(timeoutRef.current);
    };
  }, [fullText]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      <div className="text-center z-10 px-4">
        <h6 className="text-xl md:text-xl font-semibold mb-2 text-gray-300">
          {lang === "es" ? "¡Hola! Soy" : "Hi! I'm"}
        </h6>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent leading-right">
          Víctor Reig
        </h1>
        <p>
          <span className="text-2xl md:text-3xl font-semibold text-gray-200">
            {displayedText}
            <span className="animate-pulse">|</span>
          </span>
        </p>
      </div>
    </section>
  );
};