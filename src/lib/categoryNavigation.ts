export function scrollToCategoryHeading(id: string) {
  const heading = document.getElementById(id)?.querySelector("h3")

  if (!(heading instanceof HTMLElement)) return false

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches

  heading.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
    block: "center",
  })

  return true
}
