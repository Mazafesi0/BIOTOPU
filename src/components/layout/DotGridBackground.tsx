import { useEffect, useState, type CSSProperties } from "react"
import DotGrid from "@/components/reactbits/DotGrid"
import { dotGridConfig } from "@/config/dotGrid"

// Anchura (px) del desvanecido en cada borde de la pantalla.
const EDGE_PX = 72
// Los puntos aparecen cuando esta sección entra en pantalla.
const TRIGGER_ID = "descripcion"
// Cuánto de la sección tiene que verse (0–1) antes de arrancar.
const TRIGGER_THRESHOLD = 0.1

const HORIZONTAL = `linear-gradient(to right, transparent 0, black ${EDGE_PX}px, black calc(100% - ${EDGE_PX}px), transparent 100%)`
const VERTICAL = `linear-gradient(to bottom, transparent 0, black ${EDGE_PX}px, black calc(100% - ${EDGE_PX}px), transparent 100%)`

const maskStyle: CSSProperties = {
  maskImage: `${HORIZONTAL}, ${VERTICAL}`,
  WebkitMaskImage: `${HORIZONTAL}, ${VERTICAL}`,
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
}

export default function DotGridBackground() {
  const [active, setActive] = useState(false)

  useEffect(() => {
    const target = document.getElementById(TRIGGER_ID)
    // Si no encuentra la sección, arranca igualmente.
    if (!target) {
      setActive(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true)
          observer.disconnect()
        }
      },
      { threshold: TRIGGER_THRESHOLD }
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
      style={maskStyle}
    >
      {active && <DotGrid {...dotGridConfig} />}
    </div>
  )
}