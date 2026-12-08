import { useEffect, useRef, useState } from "react"
import CategorySection from "@/components/common/CategorySection"
import CountUp from "@/components/common/CountUp"
import SplitText from "@/components/reactbits/SplitText"
import WaveDivider from "@/components/separators/WaveDivider"
import { parametros } from "@/data/parametros"

// Duración (s) de la cuenta desde 0 hasta cada cifra. Siempre por debajo de 5.
const COUNT_SECONDS = 2.5

function DatosAcuario() {
  const { litros, temperatura, medidas } = parametros
  const containerRef = useRef<HTMLDivElement>(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container || started) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setStarted(true)
        observer.disconnect()
      },
      { threshold: 0.1 }
    )
    observer.observe(container)

    return () => observer.disconnect()
  }, [started])

  return (
    <div
      ref={containerRef}
      className="overflow-hidden rounded-2xl border border-white/25 bg-black/75 p-8 text-white/90"
    >
      {/* Volumen y temperatura */}
      <div className="flex flex-col gap-4 text-4xl font-normal tracking-wide">
        <div className="flex items-baseline gap-3">
          <CountUp
            value={litros.valor}
            duration={COUNT_SECONDS}
            start={started}
            trigger="load"
          />
          <SplitText text={litros.unidad} start={started} trigger="load" />
        </div>
        <div className="flex items-baseline gap-3">
          <CountUp
            value={temperatura.valor}
            duration={COUNT_SECONDS}
            start={started}
            trigger="load"
          />
          <SplitText text={temperatura.unidad} start={started} trigger="load" />
        </div>
      </div>

      {/* Ola que se mueve de izquierda a derecha, de borde a borde de la tarjeta */}
      <WaveDivider className="-mx-8 my-8" />

      {/* Medidas del agua */}
      <ul className="flex flex-col gap-8">
        {medidas.map((medida) => (
          <li key={medida.nombre} className="flex items-end justify-between gap-4">
            <div className="flex flex-col items-start gap-2">
              <SplitText
                text={medida.nombre}
                start={started}
                trigger="load"
                className="text-2xl font-normal"
              />
              <SplitText
                text={medida.etiqueta}
                start={started}
                trigger="load"
                className="text-xs text-white/70"
              />
            </div>

            <div className="flex flex-col items-end gap-2">
              <div className="flex items-baseline gap-0.5 text-2xl font-normal">
                <CountUp
                  value={medida.valor}
                  decimals={medida.decimales}
                  duration={COUNT_SECONDS}
                  start={started}
                  trigger="load"
                />
                {medida.unidad && (
                  <SplitText text={medida.unidad} start={started} trigger="load" />
                )}
              </div>
              <SplitText
                text={medida.descripcion}
                start={started}
                trigger="load"
                className="text-xs text-white/70"
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Parametros() {
  return (
    <CategorySection
      id="parametros"
      number="05"
      title="Parámetros"
      footer={<DatosAcuario />}
    >
      {parametros.parrafos.map((parrafo) => (
        <p key={parrafo}>{parrafo}</p>
      ))}
    </CategorySection>
  )
}