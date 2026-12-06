import type { ReactNode } from "react"
import Reveal from "@/components/common/Reveal"

interface Props {
  id: string
  number: string
  title: string
  children: ReactNode
  sectionClassName?: string
  // Si es false, el contenido va sin tarjeta (útil para galerías o carruseles).
  card?: boolean
  // Contenido que va debajo de la tarjeta, fuera de ella (por ejemplo, un carrusel).
  footer?: ReactNode
}

export default function CategorySection({
  id,
  number,
  title,
  children,
  sectionClassName = "flex w-full scroll-mt-24 justify-center px-6 py-20 font-['Montserrat']",
  card = true,
  footer,
}: Props) {
  return (
    <section
      id={id}
      className={sectionClassName}
    >
      <Reveal>
        <h3 className="text-left text-3xl font-bold text-white/90">
          <span className="mr-3 font-normal text-white/40">{number}</span>
          {title}
        </h3>

        <hr className="mb-8 mt-4 border-white/25" />

        {card ? (
          <div className="px-2">
            <div className="rounded-2xl border border-white/25 bg-black/75 p-8">
              <div className="flex w-full max-w-md flex-col gap-8 text-base leading-relaxed text-white/85">
                {children}
              </div>
            </div>
          </div>
        ) : (
          <div className="px-2">{children}</div>
        )}

        {footer && <div className="mt-8 px-2">{footer}</div>}
      </Reveal>
    </section>
  )
}