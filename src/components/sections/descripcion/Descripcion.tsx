import Reveal from "@/components/common/Reveal"
import { descripcion } from "@/data/descripcion"

export default function Descripcion() {
  return (
    <section
      id="descripcion"
      className="flex w-full justify-center px-6 py-20 font-['Montserrat']"
    >
    <Reveal>
        <h3 className="mb-8 text-left text-3xl font-bold text-white/90">
        ¿Qué es un biotopo?
        </h3>
        <div className="px-2">
        <div className="rounded-2xl border border-white/25 bg-black/75 p-8">
        <div className="flex w-full max-w-md flex-col gap-8 text-base leading-relaxed text-white/85 ">
            {descripcion.parrafos.map((parrafo) => (
              <p key={parrafo}>{parrafo}</p>
            ))}
        </div>
        </div>
        </div>
    </Reveal>
    </section>
  )
}