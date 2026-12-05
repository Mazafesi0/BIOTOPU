export interface Animal {
  id: string
  nombre: string
  imagen: string
  cientifico?: string
  autor?: string
  descripcion?: string
}

export const animales: Animal[] = [
  {
    id: "luchador-de-siam",
    nombre: "Luchador de Siam",
    imagen: "/images/animales/luchador-de-siam.jpg",
  },
  {
    id: "gamba-de-agua-dulce",
    nombre: "Gamba de agua dulce",
    imagen: "/images/animales/gamba-de-agua-dulce.jpg",
  },
  {
    id: "caracol-mago-blanco",
    nombre: "Caracol mago blanco",
    imagen: "/images/animales/caracol-mago-blanco.jpg",
  },
  {
    id: "caracol-cuerno-de-carnero",
    nombre: "Caracol cuerno de carnero",
    imagen: "/images/animales/caracol-cuerno-de-carnero.jpg",
  },
  {
    id: "rasbora-gorrion",
    nombre: "Rasbora gorrión",
    imagen: "/images/animales/rasbora-gorrion.jpg",
    cientifico: "Boraras urophthalmoides",
    autor: "Kottelat, 1991",
    descripcion:
      "Microdepredador ovíparo que se alimenta de insectos y zooplancton. Se lo encuentra en las zonas medias del agua entre la vegetación, nadando en banco. Muy típico de Tailandia.",
  },
]