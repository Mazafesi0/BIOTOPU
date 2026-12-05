import { useId, useState } from "react"
import type { Comunidad } from "@/data/localidad"

export default function ComunidadItem({ comunidad }: { comunidad: Comunidad }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <li className="border-b border-white/15 last:border-b-0">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-3 py-3 text-left"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-white/60 transition-transform duration-300 ${
            open ? "rotate-90" : ""
          }`}
        >
          <path d="m9 6 6 6-6 6" />
        </svg>

        <span className="font-semibold text-white/90">
          {comunidad.nombre}{" "}
          <span className="font-normal text-white/50">({comunidad.nativo})</span>
        </span>
      </button>

      <div
        id={panelId}
        aria-hidden={!open}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pb-4 pl-7">{comunidad.descripcion}</p>
        </div>
      </div>
    </li>
  )
}