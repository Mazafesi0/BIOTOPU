export interface Animal {
  id: string
  nombre: string
  imagen: string
  // Foto que se muestra a la derecha de la tarjeta de información.
  fichaImagen?: string
  cientifico?: string
  // Quien lo describió por primera vez y el año: "Kottelat, 1991".
  autor?: string
  descripcion?: string
}

export const animales: Animal[] = [
  {
    id: "luchador-de-siam",
    nombre: "Luchador de Siam",
    imagen: "/images/animales/luchador-de-siam.jpg",
    fichaImagen: "/images/animales/luchador-de-siam-ficha.jpg",
  },
  {
    id: "gamba-de-agua-dulce",
    nombre: "Gamba de agua dulce",
    imagen: "/images/animales/gamba-de-agua-dulce.jpg",
    fichaImagen: "/images/animales/gamba-de-agua-dulce-ficha.jpg",
  },
  {
    id: "caracol-mago-blanco",
    nombre: "Caracol mago blanco",
    imagen: "/images/animales/caracol-mago-blanco.jpg",
    fichaImagen: "/images/animales/caracol-mago-blanco-ficha.jpg",
  },
  {
    id: "caracol-cuerno-de-carnero",
    nombre: "Caracol cuerno de carnero",
    imagen: "/images/animales/caracol-cuerno-de-carnero.jpg",
    fichaImagen: "/images/animales/caracol-cuerno-de-carnero-ficha.jpg",
  },
  {
    id: "rasbora-gorrion",
    nombre: "Rasbora gorrión",
    imagen: "/images/animales/rasbora-gorrion.jpg",
    fichaImagen: "/images/animales/rasbora-gorrion-ficha.jpg",
    cientifico: "Boraras urophthalmoides",
    autor: "Kottelat, 1991",
    descripcion:
      "Microdepredador ovíparo que se alimenta de insectos y zooplancton. Se lo encuentra en las zonas medias del agua entre la vegetación, nadando en banco. Muy típico de Tailandia.",
  },
]