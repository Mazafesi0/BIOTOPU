import { useRef, useState } from "react"
import CategorySection from "@/components/common/CategorySection"
import CenterOnClick from "@/components/common/CenterOnClick"
import AccordionGallery from "@/components/reactbits/AccordionGallery"
import { accordionGalleryConfig } from "@/config/accordionGallery"
import { animales } from "@/data/animales"
import EspecieCard from "@/components/sections/especies/EspecieCard"
import FichaButton from "@/components/sections/animales/FichaButton"

const items = animales.map((animal) => ({
  image: animal.imagen,
  label: animal.nombre,
  link: `#${animal.id}`,
}))

export default function Animales() {
  const wrapper = useRef<HTMLDivElement>(null)

  // Panel desplegado en el acordeón (al inicio, el que marca defaultIndex).
  const [activeId, setActiveId] = useState(
    animales[accordionGalleryConfig.defaultIndex]?.id ?? animales[0].id
  )
  const [openId, setOpenId] = useState<string | null>(null)

  const activeAnimal = animales.find((a) => a.id === activeId) ?? animales[0]
  const openAnimal = animales.find((a) => a.id === openId)

  // Marca como activo el animal al que pertenece un enlace.
  const select = (link: Element | null | undefined) => {
    const id = link?.getAttribute("href")?.replace("#", "")
    if (id && animales.some((a) => a.id === id)) setActiveId(id)
  }

  const handleItemClick = (item: HTMLElement) =>
    select(item.closest("a") ?? item.querySelector("a"))

  return (
    <CategorySection id="animales" number="03" title="Animales" card={false}>
      <div
        ref={wrapper}
        className="relative"
        // Con el ratón: al pasar por encima de un panel pasa a ser el activo.
        onPointerOver={(event) => {
          if (event.pointerType !== "touch") {
            select((event.target as Element).closest("a"))
          }
        }}
        // Con el teclado: al enfocar un panel.
        onFocus={(event) => select((event.target as Element).closest("a"))}
      >
        <CenterOnClick onItemClick={handleItemClick}>
          <AccordionGallery items={items} {...accordionGalleryConfig} />
        </CenterOnClick>

        <FichaButton
          container={wrapper}
          itemId={activeAnimal.id}
          label={activeAnimal.nombre}
          onOpen={() => setOpenId(activeAnimal.id)}
        />
      </div>

      <p className="mt-4 text-center text-sm text-white/50">
        Toca un animal para abrirlo y pulsa el icono para ver su ficha.
      </p>

      {openAnimal && (
        <EspecieCard especie={openAnimal} onClose={() => setOpenId(null)} />
      )}
    </CategorySection>
  )
}