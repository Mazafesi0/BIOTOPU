import { useEffect, useRef } from "react"
import { gsap } from "gsap"

interface Props {
  value: number
  decimals?: number
  start?: boolean
  trigger?: "view" | "load"
  // Duración de la cuenta en segundos (siempre por debajo de 5).
  duration?: number
  // Espera (s) desde que el número se ve hasta que empieza a contar.
  delay?: number
  className?: string
}

export default function CountUp({
  value,
  decimals = 0,
  start = true,
  trigger = "view",
  duration = 2.5,
  delay = 0.3,
  className = "",
}: Props) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !start) return

    const format = (n: number) => n.toFixed(decimals)
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const state = { n: 0 }
    let tween: gsap.core.Tween | null = null

    el.textContent = format(0)

    const animate = () => {
      if (reduce) {
        el.textContent = format(value)
        return
      }

      tween = gsap.to(state, {
        n: value,
        delay,
        duration: Math.min(duration, 4.9),
        ease: "power2.inOut",
        onUpdate: () => {
          el.textContent = format(state.n)
        },
      })
    }

    if (trigger === "load") {
      animate()
      return () => {
        tween?.kill()
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        animate()
      },
      { threshold: 0.6 }
    )
    observer.observe(el)

    return () => {
      observer.disconnect()
      tween?.kill()
    }
  }, [value, decimals, start, trigger, duration, delay])

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {(0).toFixed(decimals)}
    </span>
  )
}