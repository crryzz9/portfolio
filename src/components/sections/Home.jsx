import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const Home = ({ lang, isLoaded }) => {
  const texts = {
    en: {
      hi: "Hi! I'm",
      role: 'Full Stack Developer',
      intro: 'I build web apps from the interface to the server.',
      projects: 'See projects',
      contact: 'Contact me',
    },
    es: {
      hi: '¡Hola! Soy',
      role: 'Desarrollador Full Stack',
      intro: 'Creo aplicaciones web, de la interfaz al servidor.',
      projects: 'Ver proyectos',
      contact: 'Contáctame',
    },
  };
  const t = texts[lang] || texts.en;

  const [displayedText, setDisplayedText] = useState('');
  const sectionRef = useRef(null);

  // Efecto de escritura: empieza al terminar la carga y se repite al cambiar de idioma
  useEffect(() => {
    if (!isLoaded) return;
    if (reducedMotion()) {
      setDisplayedText(t.role);
      return;
    }
    let length = 0;
    setDisplayedText('');
    const interval = setInterval(() => {
      length++;
      setDisplayedText(t.role.slice(0, length));
      if (length === t.role.length) clearInterval(interval);
    }, 70);
    return () => clearInterval(interval);
  }, [isLoaded, t.role]);

  useEffect(() => {
    if (!isLoaded || reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-line]', { yPercent: 110, duration: 1, ease: 'power4.out', stagger: 0.12 });
      gsap.from('[data-fade]', { y: 20, autoAlpha: 0, duration: 0.7, ease: 'power3.out', stagger: 0.1, delay: 0.5 });
    }, sectionRef);
    return () => ctx.revert();
  }, [isLoaded]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="min-h-svh flex items-center bg-gradient-to-b from-gray-900 to-gray-800 text-white px-5 pt-24 pb-28"
    >
      <div data-hero className="w-full max-w-6xl mx-auto text-center">
        <p data-fade className="text-xl md:text-2xl font-semibold text-gray-300">{t.hi}</p>

        <h1 translate="no" className="mt-2 flex flex-wrap justify-center gap-x-[0.2em] text-[clamp(3.25rem,10vw,8rem)] font-bold leading-[0.95] tracking-[-0.04em]">
          {['Víctor', 'Reig'].map((word) => (
            // El relleno evita que overflow-hidden corte la tilde y la "g"
            <span key={word} data-word className="block overflow-hidden pt-[0.08em] pb-[0.2em] -mb-[0.2em]">
              <span data-line className="block w-fit pr-[0.06em] pb-[0.2em] -mb-[0.2em] bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                {word}{' '}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-8 flex flex-col items-center gap-8">
          <div data-fade>
            <p className="text-2xl md:text-3xl font-semibold text-gray-200">
              <span className="sr-only">{t.role}</span>
              <span aria-hidden="true">
                {displayedText}
                <span className="animate-pulse motion-reduce:animate-none">|</span>
              </span>
            </p>
            <p className="mt-2 text-lg text-gray-300">{t.intro}</p>
          </div>

          <div data-fade className="flex flex-wrap justify-center gap-3">
            <a href="#projects" className="rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-800">
              {t.projects}
            </a>
            <a href="#contact" className="rounded-full border border-white/25 px-6 py-3 font-semibold text-white transition-colors hover:border-blue-400 hover:bg-white/10">
              {t.contact}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
