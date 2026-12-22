import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollAnimations(scope, lang) {
  useEffect(() => {
    const mm = gsap.matchMedia(scope)

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const all = gsap.utils.toArray

      // Portada: el nombre se abre hacia los lados mientras el contenido se queda atrás
      const [first, last] = all('[data-word]')
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: 0.5 },
      })
        .to('[data-hero]', { y: () => window.innerHeight * 0.35, opacity: 0 }, 0)
        .to(first, { x: () => -window.innerWidth * 0.3 }, 0)
        .to(last, { x: () => window.innerWidth * 0.3 }, 0)

      // Títulos y textos que entran desde un lado (data-slide = distancia en px)
      all('[data-slide]').forEach((el) => {
        gsap.from(el, {
          x: Number(el.dataset.slide),
          opacity: 0,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'clamp(top 60%)', scrub: 0.5 },
        })
      })

      // Tarjetas: se anima el hueco y no la tarjeta, porque Swapy usa el transform de la tarjeta.
      // Sin scrub y limpiando al acabar, para no interferir con el arrastre.
      all('[data-swapy-slot]').forEach((slot, i) => {
        const side = i % 2 ? 1 : -1
        gsap.from(slot, {
          x: side * 160,
          y: 80,
          rotation: side * 8,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'all',
          scrollTrigger: { trigger: slot, start: 'top 85%', once: true },
        })
      })

      // Proyectos: la captura se levanta y crece hasta ocupar todo el ancho
      all('[data-shot]').forEach((shot) => {
        gsap.from(shot, {
          scale: 0.6,
          rotationX: 35,
          transformPerspective: 1200,
          transformOrigin: '50% 0%',
          ease: 'none',
          scrollTrigger: { trigger: shot.parentElement, start: 'top bottom', end: 'top 15%', scrub: 0.5 },
        })
      })
    })

    return () => mm.revert()
  }, [scope])

  // Los textos cambian de alto con el idioma
  useEffect(() => ScrollTrigger.refresh(), [lang])
}
