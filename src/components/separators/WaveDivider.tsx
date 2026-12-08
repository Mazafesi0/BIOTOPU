// Ancho y alto (px) de una ola, y tiempo (s) que tarda en avanzar una ola entera.
const WAVE_WIDTH = 40
const WAVE_HEIGHT = 16
const SPEED_SECONDS = 2.4

const MID = WAVE_HEIGHT / 2
const WAVE_SVG = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WAVE_WIDTH} ${WAVE_HEIGHT}"><path d="M0 ${MID} Q${WAVE_WIDTH / 4} 0 ${WAVE_WIDTH / 2} ${MID} T${WAVE_WIDTH} ${MID}" fill="none" stroke="white" stroke-opacity="0.85" stroke-width="2"/></svg>`
)}`

export default function WaveDivider({ className = "" }: { className?: string }) {
  return (
    <>
      <style>{`
        @keyframes wave-slide {
          from { background-position-x: 0; }
          to { background-position-x: ${WAVE_WIDTH}px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .wave-divider { animation: none !important; }
        }
      `}</style>

      <div
        aria-hidden="true"
        className={`wave-divider ${className}`}
        style={{
          height: WAVE_HEIGHT,
          backgroundImage: `url("${WAVE_SVG}")`,
          backgroundRepeat: "repeat-x",
          backgroundSize: `${WAVE_WIDTH}px ${WAVE_HEIGHT}px`,
          animation: `wave-slide ${SPEED_SECONDS}s linear infinite`,
        }}
      />
    </>
  )
}