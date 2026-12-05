import type { ReactNode } from "react"
import CategorySection from "@/components/common/CategorySection"
import Carousel from "@/components/reactbits/Carousel"
import { highlightsConfig } from "@/config/carousel"
import { localidad } from "@/data/localidad"
import ComunidadItem from "@/components/sections/localidad/ComunidadItem"

function Bloque({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h4 className="text-xl font-semibold text-white/90">{titulo}</h4>
      {children}
    </div>
  )
}

export default function Localidad() {
  const { geografia, cultura, fotos } = localidad

  return (
    <CategorySection
      id="localidad"
      number="02"
      title="Localidad"
      footer={
        <div className="relative aspect-[1.6] w-full">
          <Carousel items={fotos} {...highlightsConfig} />
        </div>
      }
    >
      <p className="text-sm font-normal uppercase tracking-widest text-white/60">
        {localidad.nombre}
      </p>

      <Bloque titulo={geografia.titulo}>
        {geografia.parrafos.map((parrafo) => (
          <p key={parrafo}>{parrafo}</p>
        ))}
      </Bloque>

      <Bloque titulo={cultura.titulo}>
        {cultura.parrafos.map((parrafo) => (
          <p key={parrafo}>{parrafo}</p>
        ))}

        <ul className="flex flex-col">
          {cultura.comunidades.map((comunidad) => (
            <ComunidadItem key={comunidad.nombre} comunidad={comunidad} />
          ))}
        </ul>
      </Bloque>
    </CategorySection>
  )
}