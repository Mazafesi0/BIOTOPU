import { useEffect, useState } from "react"

interface Options {
  src: string
  width: number
  height: number
  background: string
  // Margen vacío a cada lado: 0.25 = el logo ocupa la mitad del ancho y del alto.
  padding?: number
}

// Dibuja el logo, centrado y sin recortar, sobre un fondo liso
// y devuelve la imagen resultante lista para el componente.
export function useLogoImage({ src, width, height, background, padding = 0.25 }: Options) {
  const [dataUrl, setDataUrl] = useState<string | undefined>()

  useEffect(() => {
    let cancelled = false
    const img = new Image()

    img.onload = () => {
      if (cancelled) return
      const ratio = 2 // más nitidez en pantallas de alta densidad
      const canvas = document.createElement("canvas")
      canvas.width = width * ratio
      canvas.height = height * ratio
      const ctx = canvas.getContext("2d")
      if (!ctx) return

      ctx.fillStyle = background
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const maxW = canvas.width * (1 - padding * 2)
      const maxH = canvas.height * (1 - padding * 2)
      const k = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight)
      const w = img.naturalWidth * k
      const h = img.naturalHeight * k
      ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h)

      setDataUrl(canvas.toDataURL("image/png"))
    }
    img.src = src

    return () => {
      cancelled = true
    }
  }, [src, width, height, background, padding])

  return dataUrl
}