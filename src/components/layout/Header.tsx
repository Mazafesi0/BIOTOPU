import Silk from "@/components/reactbits/Silk"
import SplitText from "@/components/reactbits/SplitText"
import { biotopo } from "@/config/biotopo"
import { silkConfig } from "@/config/silk"

// Opaco hasta el 50 % de la altura; después se desvanece hasta 0 % en el borde inferior.
const FADE_MASK =
  "linear-gradient(to bottom, black 0%, black 35%, transparent 100%)"

export default function Header() {
  return (
    <header className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-black px-6 text-center font-['Montserrat'] text-white ">
      {/* Fondo animado con desvanecido */}
      <div
        className="absolute inset-0 z-0"
        style={{ maskImage: FADE_MASK, WebkitMaskImage: FADE_MASK }}
      >
        <Silk {...silkConfig} />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 100%)",
        }}
      />

      {/* Contenido por encima */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        <div className="flex flex-wrap justify-center gap-x-3 text-3xl font-bold leading-none sm:text-5xl">
          {biotopo.titulo.map((parte) => (
            <div key={parte} className="whitespace-nowrap">
              <SplitText text={parte} />
            </div>
          ))}
        </div>

        <div aria-hidden="true" className="h-px w-20 bg-white/70" />

        <div className="flex flex-col text-sm font-normal leading-tight tracking-widest">
          {biotopo.provincia.map((linea) => (
            <p key={linea}>{linea}</p>
          ))}
        </div>

        <p className="text-sm font-normal tracking-widest">{biotopo.pais}</p>
      </div>
    </header>
  )
}