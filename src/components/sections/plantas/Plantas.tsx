import { useRef, useState } from "react"
import CategorySection from "@/components/common/CategorySection"
import CenterOnClick from "@/components/common/CenterOnClick"
import AccordionGallery from "@/components/reactbits/AccordionGallery"
import { accordionGalleryConfig } from "@/config/accordionGallery"
import EspecieCard from "@/components/sections/especies/EspecieCard"
import FichaButton from "@/components/sections/animales/FichaButton"
import { plantas } from "@/data/plantas"

const PLANT_IMAGE = "/images/categorias/plantas.jpg"

const items = plantas.map((planta) => ({
  image: planta.imagen ?? PLANT_IMAGE,
  label: planta.nombre,
  link: `#${planta.id}`,
}))

export default function Plantas() {
  const wrapper = useRef<HTMLDivElement>(null)
  const [activeId, setActiveId] = useState(
    plantas[accordionGalleryConfig.defaultIndex]?.id ?? plantas[0].id
  )
  const [openId, setOpenId] = useState<string | null>(null)

  const activePlant = plantas.find((planta) => planta.id === activeId) ?? plantas[0]
  const openPlant = plantas.find((planta) => planta.id === openId)

  const select = (link: Element | null | undefined) => {
    const id = link?.getAttribute("href")?.replace("#", "")
    if (id && plantas.some((planta) => planta.id === id)) setActiveId(id)
  }

  const handleItemClick = (item: HTMLElement) =>
    select(item.closest("a") ?? item.querySelector("a"))

  return (
    <CategorySection id="plantas" number="04" title="Plantas" card={false}>
      <div
        ref={wrapper}
        className="relative"
        onPointerOver={(event) => {
          if (event.pointerType !== "touch") {
            select((event.target as Element).closest("a"))
          }
        }}
        onFocus={(event) => select((event.target as Element).closest("a"))}
      >
        <CenterOnClick onItemClick={handleItemClick}>
          <AccordionGallery items={items} {...accordionGalleryConfig} />
        </CenterOnClick>

        <FichaButton
          container={wrapper}
          itemId={activePlant.id}
          label={activePlant.nombre}
          onOpen={() => setOpenId(activePlant.id)}
        />
      </div>

      <p className="mt-4 text-center text-sm text-white/50">
        Toca una planta para seleccionarla y pulsa el icono para ver su ficha.
      </p>

      {openPlant && (
        <EspecieCard especie={openPlant} onClose={() => setOpenId(null)} />
      )}
    </CategorySection>
  )
}
