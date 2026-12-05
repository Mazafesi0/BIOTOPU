import { descripcion } from "@/data/descripcion"

export default function Descripcion() {
  return (
    <section
      id="descripcion"
      className="flex w-full justify-center px-6 py-20 font-['Montserrat']"
    >
    <div className="rounded-2xl border border-white/25 bg-black/75 p-8">
      <div className="flex w-full max-w-md flex-col gap-8 text-base leading-relaxed text-white/85 ">
        {descripcion.parrafos.map((parrafo) => (
            <p key={parrafo}>{parrafo}</p>
        ))}
      </div>
    </div>
    </section>
  )
}