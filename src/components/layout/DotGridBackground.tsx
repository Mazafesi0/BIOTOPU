import type { CSSProperties } from "react"
import DotGrid from "@/components/reactbits/DotGrid"
import { dotGridConfig } from "@/config/dotGrid"

// Anchura (px) del desvanecido en cada borde de la pantalla.
const EDGE_PX = 72

const HORIZONTAL = `linear-gradient(to right, transparent 0, black ${EDGE_PX}px, black calc(100% - ${EDGE_PX}px), transparent 100%)`
const VERTICAL = `linear-gradient(to bottom, transparent 0, black ${EDGE_PX}px, black calc(100% - ${EDGE_PX}px), transparent 100%)`

// Dos máscaras (horizontal y vertical) que se multiplican: los cuatro lados se desvanecen.
const maskStyle: CSSProperties = {
  maskImage: `${HORIZONTAL}, ${VERTICAL}`,
  WebkitMaskImage: `${HORIZONTAL}, ${VERTICAL}`,
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
}

export default function DotGridBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
      style={maskStyle}
    >
      <DotGrid {...dotGridConfig} />
    </div>
  )
}