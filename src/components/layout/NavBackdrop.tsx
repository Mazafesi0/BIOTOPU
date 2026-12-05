// Ajustes tomados de Glass Icons (valores por defecto del componente).
const TINT = "rgba(49, 34, 85, 0.47)"
const TINT_OPACITY = 0.2 // 0–1: cuánto color tiene el cristal
const FROST = 0.5 // 0–1: cuánto desenfoca lo que pasa por detrás
const SHINE = 0 // brillo del borde superior izquierdo
const SHADE = 0.55 // sombra del borde inferior derecho
const RADIUS_PX = 25 // redondeo de las esquinas inferiores

const BLUR_PX = 2 + FROST * 10

export default function NavBackdrop() {
  const filter = `blur(${BLUR_PX}px) saturate(1.4)`

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-30 h-24"
      style={{
        borderRadius: `0 0 ${RADIUS_PX}px ${RADIUS_PX}px`,
        background: `color-mix(in srgb, ${TINT} ${TINT_OPACITY * 100}%, transparent)`,
        backdropFilter: filter,
        WebkitBackdropFilter: filter,
        boxShadow: [
          "0 12px 24px -14px rgba(0, 0, 0, 0.45)",
          `inset 2px 3px 4px -2px rgba(255, 255, 255, ${SHINE})`,
          `inset -3px -4px 8px -4px rgba(0, 0, 0, ${SHADE})`,
          "inset -1px -1px 2px -1px rgba(255, 255, 255, 0.3)",
        ].join(", "),
      }}
    />
  )
}