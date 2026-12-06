import { useEffect, useRef, useState, type RefObject } from "react"

// Distancia (px) al borde de la foto.
const OFFSET = 12
// Tamaño (px) del botón.
const SIZE = 40
// Tiempo (ms) que el panel debe estar quieto antes de mostrar el botón.
const SETTLE_MS = 150
// Tiempo máximo (ms) de espera.
const MAX_MS = 2500

interface Props {
  container: RefObject<HTMLElement | null>
  animalId: string
  label: string
  onOpen: () => void
}

export default function FichaButton({ container, animalId, label, onOpen }: Props) {
  const button = useRef<HTMLButtonElement>(null)
  const [visible, setVisible] = useState(false)
  const [resizeTick, setResizeTick] = useState(0)

  useEffect(() => {
    const onResize = () => setResizeTick((t) => t + 1)
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  useEffect(() => {
    const wrap = container.current
    const el = button.current
    if (!wrap || !el) return

    // Al cambiar de panel, el botón se oculta y reaparece en el nuevo.
    setVisible(false)
    let frame = 0
    const start = performance.now()
    let stableSince = start
    let lastKey = ""

    const tick = (now: number) => {
      const item = wrap.querySelector<HTMLElement>(`a[href="#${animalId}"]`)
      if (item) {
        const w = wrap.getBoundingClientRect()
        const r = item.getBoundingClientRect()
        // Arriba a la izquierda del panel.
        const x = r.left - w.left + OFFSET
        const y = r.top - w.top + OFFSET
        el.style.transform = `translate(${x}px, ${y}px)`

        const key = `${x.toFixed(1)}|${y.toFixed(1)}|${r.height.toFixed(1)}`
        if (key !== lastKey) {
          lastKey = key
          stableSince = now
        }
        if (now - stableSince >= SETTLE_MS) {
          setVisible(true)
          return
        }
      }

      if (now - start < MAX_MS) frame = requestAnimationFrame(tick)
      else setVisible(true)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [container, animalId, resizeTick])

  return (
    <button
      ref={button}
      type="button"
      onClick={onOpen}
      aria-label={`Ver ficha de ${label}`}
      tabIndex={visible ? 0 : -1}
      style={{ width: SIZE, height: SIZE }}
      className={`absolute left-0 top-0 z-20 flex items-center justify-center rounded-full bg-black/55 text-white/90 backdrop-blur-sm transition-opacity duration-300 hover:text-white ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-5 w-5"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M16 13H8" />
        <path d="M16 17H8" />
        <path d="M10 9H8" />
      </svg>
    </button>
  )
}