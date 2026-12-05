export interface Category {
  id: string
  label: string
  description: string
  image: string
}

export const categories: Category[] = [
  {
    id: "proyecto",
    label: "PROYECTO",
    description: "Un biotopo del río Kok, en el norte de Tailandia.",
    image: "/images/categorias/proyecto.jpg",
  },
  {
    id: "localidad",
    label: "LOCALIDAD",
    description: "Huai Chomphu, en la provincia de Chiang Rai.",
    image: "/images/categorias/localidad.jpg",
  },
  {
    id: "animales",
    label: "ANIMALES",
    description: "Las especies que conviven en el acuario.",
    image: "/images/categorias/animales.jpg",
  },
  {
    id: "plantas",
    label: "PLANTAS",
    description: "La vegetación del biotopo.",
    image: "/images/categorias/plantas.jpg",
  },
  {
    id: "parametros",
    label: "PARÁMETROS",
    description: "Las condiciones del agua.",
    image: "/images/categorias/parametros.jpg",
  },
]