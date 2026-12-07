import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react"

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

function FichaIcon() {
  return (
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
  )
}

export default function FichaButton({ container, animalId, label, onOpen }: Props) {
  const button = useRef<HTMLButtonElement>(null)
  const leavingElement = useRef<HTMLSpanElement>(null)
  const leavingAnimalId = useRef<string | null>(null)
  const [visible, setVisible] = useState(false)
  const [leavingButton, setLeavingButton] = useState<{
    animalId: string
    x: number
    y: number
    fading: boolean
  } | null>(null)
  const hasAppeared = useRef(false)
  const previousAnimal = useRef({ animalId, label })
  const [resizeTick, setResizeTick] = useState(0)

  useEffect(() => {
    const onResize = () => setResizeTick((t) => t + 1)
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  useLayoutEffect(() => {
    const previous = previousAnimal.current
    previousAnimal.current = { animalId, label }
    if (previous.animalId === animalId || !hasAppeared.current) return

    const wrap = container.current
    const el = button.current
    if (!wrap || !el) return

    const wrapRect = wrap.getBoundingClientRect()
    const buttonRect = el.getBoundingClientRect()
    leavingAnimalId.current = previous.animalId
    setLeavingButton({
      animalId: previous.animalId,
      x: buttonRect.left - wrapRect.left,
      y: buttonRect.top - wrapRect.top,
      fading: false,
    })

    const item = wrap.querySelector<HTMLElement>(`a[href="#${animalId}"]`)
    if (item) {
      const itemRect = item.getBoundingClientRect()
      el.style.transform = `translate(${itemRect.left - wrapRect.left + OFFSET}px, ${
        itemRect.top - wrapRect.top + OFFSET
      }px)`
    }

    setVisible(false)
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        setVisible(true)
        setLeavingButton((current) => (current ? { ...current, fading: true } : current))
      })
    })
    const timeout = window.setTimeout(() => {
      leavingAnimalId.current = null
      setLeavingButton(null)
    }, 300)

    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(timeout)
      leavingAnimalId.current = null
    }
  }, [container, animalId, label])

  useEffect(() => {
    const wrap = container.current
    const el = button.current
    if (!wrap || !el) return

    // Solo se espera a la estabilidad para la primera aparición; al cambiar
    // de panel, el botón permanece visible y sigue su movimiento.
    let frame = 0
    const start = performance.now()
    let stableSince = start
    let lastKey = ""

    const tick = (now: number) => {
      const item = wrap.querySelector<HTMLElement>(`a[href="#${animalId}"]`)
      const leavingId = leavingAnimalId.current
      const leavingItem = leavingId
        ? wrap.querySelector<HTMLElement>(`a[href="#${leavingId}"]`)
        : null
      const leavingEl = leavingElement.current

      if (leavingItem && leavingEl) {
        const w = wrap.getBoundingClientRect()
        const r = leavingItem.getBoundingClientRect()
        leavingEl.style.transform = `translate(${r.left - w.left + OFFSET}px, ${
          r.top - w.top + OFFSET
        }px)`
      }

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
          hasAppeared.current = true
          setVisible(true)
          return
        }
      }

      if (now - start < MAX_MS) frame = requestAnimationFrame(tick)
      else {
        hasAppeared.current = true
        setVisible(true)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [container, animalId, resizeTick])

  return (
    <>
      {leavingButton && (
        <span
          ref={leavingElement}
          aria-hidden="true"
          style={{
            width: SIZE,
            height: SIZE,
            transform: `translate(${leavingButton.x}px, ${leavingButton.y}px)`,
          }}
          className={`pointer-events-none absolute left-0 top-0 z-20 flex items-center justify-center rounded-full bg-black/55 text-white/90 backdrop-blur-sm transition-opacity duration-300 ${
            leavingButton.fading ? "opacity-0" : "opacity-100"
          }`}
        >
          <FichaIcon />
        </span>
      )}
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
        <FichaIcon />
      </button>
    </>
  )
}