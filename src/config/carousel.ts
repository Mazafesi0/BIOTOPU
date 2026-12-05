import type { CarouselProps } from "@/components/reactbits/Carousel"

export const carouselConfig: Omit<CarouselProps, "items"> = {
  baseWidth: 270,
  aspectRatio: 0.62,
  effect: "slide",
  indicator: "bars",
  frame: false,
  arrows: false,
  loop: true,
  autoplay: true,
  autoplayDelay: 5000,
  pauseOnHover: false,
  theme: "dark",
  peek: 0,
  gap: 16,
  radius: 18,
  draggable: true,
  round: false,
}

// Preset "Highlights" de React Bits, para las fotos de Localidad.
export const highlightsConfig: Omit<CarouselProps, "items"> = {
  baseWidth: "100%",
  aspectRatio: 1.6,
  effect: "fade",
  indicator: "bars",
  frame: false,
  arrows: true,
  loop: true,
  autoplay: true,
  autoplayDelay: 4000,
  pauseOnHover: true,
  theme: "dark",
  peek: 64,
  gap: 16,
  radius: 20,
  draggable: true,
  round: false,
}