import type { AnimatedContentProps } from "@/components/reactbits/AnimatedContent"

export const revealConfig: AnimatedContentProps = {
  distance: 40,
  direction: "vertical",
  duration: 0.9,
  ease: "power3.out",
  stagger: 0.12,
  threshold: 0.15,
}