import Reveal from "@/components/common/Reveal"
import Carousel from "@/components/reactbits/Carousel"
import { carouselConfig } from "@/config/carousel"
import { categories } from "@/config/categories"
import { scrollToCategoryHeading } from "@/lib/categoryNavigation"

const items = categories.map((categoria, i) => ({
  title: `${String(i + 1).padStart(2, "0")} ${categoria.label}`,
  description: categoria.description,
  image: categoria.image,
}))

export default function Categorias() {
  return (
    <section
      id="categorias"
      className="flex justify-center px-8 py-10 my-0 font-['Montserrat'] sm:px-6"
    >
      <Reveal className="w-full max-w-md">
        <h3 className="text-left text-3xl pb-8 font-bold text-white/90">
          Categorías
        </h3>

        <div className="relative flex justify-center">
          <Carousel
            items={items}
            {...carouselConfig}
            onItemClick={(index) => {
              const category = categories[index]
              if (category) scrollToCategoryHeading(category.id)
            }}
          />
        </div>
      </Reveal>
    </section>
  )
}