import { categories } from "@/config/categories"

// export const curvedLoopText = "  ✦  BIOTOPO  ✦  ไบโอโทป  ✦  RÍO KOK  ✦  แม่น้ำกก  ✦  HUAI CHOMPHU  ✦  ห้วยชมภู  ✦  TAILANDIA  ✦  ประเทศไทย"
export const curvedLoopText = "✦  PROYECTO  ✦  01  "

export const curvedLoopConfig = {
  shape: "arc",
  speed: 2,
  curveAmount: 400,
  direction: "left",
  fontSize: 96,
  fontWeight: 700,
  letterSpacing: 0,
  separator: "",
  outline: false,
  scrollBoost: 0,
  edgeFade: 0,
  interactive: true,
  pauseOnHover: false,
} as const

// Texto del divisor que precede a una categoría: "✦  LOCALIDAD  ✦  02  "
export function loopTextFor(id: string) {
  const index = categories.findIndex((c) => c.id === id)
  if (index === -1) return curvedLoopText

  const number = String(index + 1).padStart(2, "0")
  return `✦  ${categories[index].label}  ✦  ${number}  `
}