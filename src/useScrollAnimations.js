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

    // Experiencia: la línea avanza con el scroll y cada puesto aparece cuando lo alcanza
    const reveal = (timeline, dot, at) =>
      timeline
        .from(dot, { scale: 0, duration: 0.3 }, at)
        .from(dot.parentElement.querySelector('[data-stop]'), { opacity: 0, y: 40, duration: 0.4 }, at)

    // Horizontal: la sección se queda fija y cada año tiene su propio tramo de scroll
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const section = document.querySelector('#experience')
      const line = section.querySelector('[data-timeline]')
      const [first, ...rest] = gsap.utils.toArray('[data-dot]')

      // El primer año aparece al llegar, antes de fijarse
      reveal(gsap.timeline({
        scrollTrigger: { trigger: line, start: 'top 85%', endTrigger: section, end: 'top 10%', scrub: 0.5 },
      }), first, 0)

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          // En ventanas bajas se fija un poco más tarde, para que quepa la línea entera
          start: () => {
            const hidden = line.getBoundingClientRect().bottom - section.getBoundingClientRect().top + 24 - window.innerHeight
            return `top+=${Math.max(0, hidden)} top`
          },
          end: '+=150%',
          pin: true,
          scrub: 0.5,
          refreshPriority: 1, // añade alto a la página: se calcula antes que lo de debajo
        },
      })
      timeline.from('[data-line-progress]', { scaleX: 0, duration: rest.length + 1, ease: 'none' }, 0)
      rest.forEach((dot, index) => reveal(timeline, dot, index + 1))

      // El menú lleva al final del tramo, con la línea ya completa
      const goToEnd = (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || !event.target.closest('a[href="#experience"]')) return
        event.preventDefault()
        window.history.pushState(null, '', '#experience')
        window.scrollTo({ top: timeline.scrollTrigger.end })
      }
      document.addEventListener('click', goToEnd)
      return () => document.removeEventListener('click', goToEnd)
    })

    // Vertical: la punta de la línea va siempre al 65% de la pantalla
    mm.add('(max-width: 767.98px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-line-progress]', {
        scaleY: 0,
        ease: 'none',
        scrollTrigger: { trigger: '[data-timeline]', start: 'top+=24 65%', end: 'bottom 65%', scrub: true },
      })
      gsap.utils.toArray('[data-dot]').forEach((dot) => {
        reveal(gsap.timeline({
          scrollTrigger: { trigger: dot.parentElement, start: 'top+=24 65%', toggleActions: 'play none none reverse' },
        }), dot, 0)
      })
    })

    return () => mm.revert()
  }, [scope])

  // Los textos cambian de alto cuando termina de cargar la tipografía
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    document.fonts.addEventListener('loadingdone', refresh)
    return () => document.fonts.removeEventListener('loadingdone', refresh)
  }, [])

  // Y también con el idioma
  useEffect(() => ScrollTrigger.refresh(), [lang])
}
