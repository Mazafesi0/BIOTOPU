import { useEffect, useState } from "react"

const MIN_WIDTH = 240

function compute(maxWidth: number, gutter: number) {
  return Math.max(MIN_WIDTH, Math.min(maxWidth, Math.floor(window.innerWidth - gutter)))
}

// Devuelve un ancho que nunca supera maxWidth ni se sale de la pantalla.
// gutter = margen total (izquierda + derecha) que se deja libre.
export function useFitWidth(maxWidth: number, gutter = 48) {
  const [width, setWidth] = useState(() => compute(maxWidth, gutter))

  useEffect(() => {
    const onResize = () => setWidth(compute(maxWidth, gutter))
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [maxWidth, gutter])

  return width
}