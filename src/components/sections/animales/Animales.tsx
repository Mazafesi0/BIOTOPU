import CategorySection from "@/components/common/CategorySection"
import AccordionGallery from "@/components/reactbits/AccordionGallery"
import { accordionGalleryConfig } from "@/config/accordionGallery"
import { animales } from "@/data/animales"

const items = animales.map((animal) => ({
  image: animal.imagen,
  label: animal.nombre,
  link: "#animales",
}))

export default function Animales() {
  return (
    <CategorySection
      id="animales"
      number="03"
      title="Animales"
      card={false}
      sectionClassName="scroll-mt-24 px-6 justify-center font-['Montserrat']"
    >
      <div className="mx-auto w-full max-w-lg">
        <AccordionGallery items={items} {...accordionGalleryConfig} />
      </div>
    </CategorySection>
  )
}