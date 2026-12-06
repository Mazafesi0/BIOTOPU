import { useEffect, useRef, type MouseEvent, type ReactNode } from "react"

// Qué cuenta como "elemento pulsable" dentro de la galería.
const ITEM_SELECTOR = "a, [role='button'], [role='tab'], li"
// Velocidad del seguimiento (s): menor = más rápido y directo, mayor = más lento y suave.
const TAU = 0.16
// Distancia (px) a partir de la cual se considera centrado.
const STOP_PX = 1
// Tiempo (ms) que el panel debe estar quieto antes de dar por terminado el movimiento.
const SETTLE_MS = 120
// Tiempo máximo (ms) del efecto, por si algo no termina de quedarse quieto.
const MAX_MS = 2500

export default function CenterOnClick({
  children,
  onItemClick,
}: {
  children: ReactNode
  onItemClick?: (item: HTMLElement) => void
}) {
  const stopRef = useRef<() => void>(() => {})

  useEffect(() => () => stopRef.current(), [])

  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    const item = (event.target as HTMLElement).closest(ITEM_SELECTOR) as HTMLElement | null
    if (!item || !event.currentTarget.contains(item)) return

    // Evita el salto instantáneo del enlace.
    if (item.tagName === "A") event.preventDefault()

    // Avisa de qué panel se ha pulsado.
    onItemClick?.(item)

    // Cancela cualquier desplazamiento anterior.
    stopRef.current()

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const tau = reduce ? 0.001 : TAU

    let frame = 0
    const start = performance.now()
    let last = start
    let stableSince = start
    let prevTop = -1
    let prevHeight = -1
    let stuck = 0

    const stop = () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("wheel", stop)
      window.removeEventListener("touchstart", stop)
      window.removeEventListener("keydown", stop)
    }
    stopRef.current = stop

    // Si el usuario toma el control del scroll, el efecto se detiene.
    window.addEventListener("wheel", stop, { passive: true })
    window.addEventListener("touchstart", stop, { passive: true })
    window.addEventListener("keydown", stop)

    const tick = (now: number) => {
      if (!item.isConnected) {
        stop()
        return
      }

      const dt = Math.min((now - last) / 1000, 0.05)
      last = now

      const rect = item.getBoundingClientRect()
      const pageTop = rect.top + window.scrollY
      const offset = rect.top + rect.height / 2 - window.innerHeight / 2

      // ¿Se sigue moviendo o agrandando el panel?
      if (Math.abs(pageTop - prevTop) > 0.5 || Math.abs(rect.height - prevHeight) > 0.5) {
        stableSince = now
      }
      prevTop = pageTop
      prevHeight = rect.height

      const before = window.scrollY
      window.scrollBy({ top: offset * (1 - Math.exp(-dt / tau)), behavior: "instant" })
      stuck = Math.abs(window.scrollY - before) < 0.1 ? stuck + 1 : 0

      const quiet = now - stableSince >= SETTLE_MS
      const arrived = Math.abs(offset) < STOP_PX || stuck >= 8
      if ((quiet && arrived) || now - start >= MAX_MS) {
        stop()
        return
      }
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
  }

  return <div onClickCapture={handleClick}>{children}</div>
}