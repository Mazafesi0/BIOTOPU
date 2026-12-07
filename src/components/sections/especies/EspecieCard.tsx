import { useCallback, useEffect, useLayoutEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { gsap } from "gsap"
import { revealConfig } from "@/config/animation"
import type { EspecieFicha } from "@/data/especies"

// Color oscuro del fondo.
const DARK = "#050508"
// Cuánto de la altura de la tarjeta (%) ocupa el degradado, contado desde abajo.
const COVERAGE = 45
// Hasta qué punto (% de la altura, desde abajo) el fondo es totalmente oscuro.
const SOLID_UNTIL = 30

const FADE = `linear-gradient(to top, ${DARK} 0%, ${DARK} ${SOLID_UNTIL}%, transparent ${COVERAGE}%)`

// El movimiento sale de los ajustes de aparición del resto de la web.
const DISTANCE = revealConfig.distance ?? 40
const DURATION = revealConfig.duration ?? 0.8
const EASE_IN = revealConfig.ease ?? "power3.out"
const EASE_OUT = "power3.in"

interface Props {
  especie: EspecieFicha
  onClose: () => void
}

export default function EspecieCard({ especie, onClose }: Props) {
  const overlay = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const closing = useRef(false)
  const onCloseRef = useRef(onClose)

  useLayoutEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  // Aparición.
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        card.current,
        { y: DISTANCE, opacity: 0 },
        { y: 0, opacity: 1, duration: DURATION, ease: EASE_IN }
      )
      gsap.fromTo(
        overlay.current,
        { opacity: 0 },
        { opacity: 1, duration: DURATION * 0.6, ease: "power1.out" }
      )
    })
    return () => ctx.revert()
  }, [])

  // Desaparición: el mismo movimiento, al revés.
  const close = useCallback(() => {
    if (closing.current) return
    closing.current = true

    gsap.to(card.current, {
      y: DISTANCE,
      opacity: 0,
      duration: DURATION,
      ease: EASE_OUT,
      overwrite: "auto",
    })
    gsap.to(overlay.current, {
      opacity: 0,
      duration: DURATION,
      ease: "power1.in",
      overwrite: "auto",
      onComplete: () => onCloseRef.current(),
    })
  }, [])

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close()
    }
    window.addEventListener("keydown", onKey)
    closeButton.current?.focus({ preventScroll: true })

    return () => {
      document.body.style.overflow = previous
      window.removeEventListener("keydown", onKey)
    }
  }, [close])

  return createPortal(
    <div
      ref={overlay}
      role="dialog"
      aria-modal="true"
      aria-label={especie.nombre}
      onClick={close}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6 font-['Montserrat'] backdrop-blur-sm"
    >
      <div
        ref={card}
        onClick={(event) => event.stopPropagation()}
        className="h-full max-h-[760px] w-full max-w-lg"
      >
        <div
          className="relative h-full overflow-hidden rounded-2xl border border-white/25"
          style={{ backgroundColor: DARK }}
        >
          {especie.fichaImagen && (
            <img
              src={especie.fichaImagen}
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          )}
          <div className="absolute inset-0" style={{ background: FADE }} />

          <button
            ref={closeButton}
            type="button"
            onClick={close}
            aria-label="Cerrar"
            className="absolute left-4 top-4 z-10 rounded-full bg-black/50 p-2 text-white/80 backdrop-blur-sm transition-colors hover:text-white"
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
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <div className="relative flex h-full flex-col justify-end p-6 text-left [text-shadow:0_1px_10px_rgba(0,0,0,0.9)]">
            <h4 className="text-3xl font-bold leading-tight text-white/95">
              {especie.nombre}
            </h4>

            {especie.cientifico && (
              <p className="mt-1 text-base italic text-white/80">{especie.cientifico}</p>
            )}

            {especie.autor && (
              <p className="mt-1 text-sm text-white/60">{especie.autor}</p>
            )}

            <p className="mt-4 text-sm leading-relaxed text-white/85">
              {especie.descripcion ?? "Ficha en preparación."}
            </p>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}