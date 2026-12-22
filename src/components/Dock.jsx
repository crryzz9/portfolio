import { useMemo, useState } from 'react'

export default function Dock({
  items,
  panelHeight = 60,
  baseItemSize = 40,
  magnification = 45,
  className = '',
}) {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  const sizes = useMemo(() => {
    return items.map((_, index) => {
      if (hoveredIndex === null) return baseItemSize
      /* Calcula la mida de cada element en funció de la seva 
        distància a l'element actualment sobrevolat.
        Els elements més propers a l'índex sobrevolat seran més 
        grans, mentre que els més llunyans mantindran la mida base. */
      const distance = Math.abs(index - hoveredIndex)
      if (distance === 0) return magnification
      if (distance === 1) return baseItemSize + (magnification - baseItemSize) * 0.45
      if (distance === 2) return baseItemSize + (magnification - baseItemSize) * 0.2
      return baseItemSize
    })
  }, [items, hoveredIndex, baseItemSize, magnification])

  return (
    <div className={`fixed bottom-4 left-1/2 z-50 -translate-x-1/2 ${className}`}>
      <div
        className="flex items-end gap-2 rounded-2xl border border-white/15 bg-[rgba(10,10,10,0.78)] px-3 shadow-2xl backdrop-blur-xl"
        style={{ height: panelHeight }}
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {items.map((item, index) => {
          const size = sizes[index]
          return (
            <button
              key={`${item.label}-${index}`}
              type="button"
              onMouseEnter={() => setHoveredIndex(index)}
              onClick={item.onClick}
              aria-label={item.label}
              className="group relative mb-2 flex items-center justify-center rounded-xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 text-gray-100 transition-all duration-200 hover:border-blue-400/70 hover:text-white"
              style={{ width: size, height: size }}
            >
              {item.icon}
              <span className="pointer-events-none absolute -top-8 rounded bg-black/90 px-2 py-1 text-xs text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}