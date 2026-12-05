import Carousel from "@/components/reactbits/Carousel"
import { carouselConfig } from "@/config/carousel"
import { categories } from "@/config/categories"

const items = categories.map((categoria, i) => ({
  title: `${String(i + 1).padStart(2, "0")} ${categoria.label}`,
  description: categoria.description,
  image: categoria.image,
}))

export default function Categorias() {
  return (
    <section
      id="categorias"
      className="flex justify-center px-6 py-20 font-['Montserrat']"
    >
      <div className="w-full max-w-md px-8">
        <h3 className="mb-8 text-left text-3xl font-bold text-white/90">
          Categorías
        </h3>

        <div className="relative flex justify-center" style={{ height: "600px" }}>
          <Carousel items={items} {...carouselConfig} />
        </div>
      </div>
    </section>
  )
}