import type { EspecieFicha } from "./especies"

export interface Animal extends EspecieFicha {
  id: string
  nombre: string
  imagen: string
}

export const animales: Animal[] = [
  {
    id: "luchador-de-siam",
    nombre: "Luchador de Siam",
    imagen: "/images/animales/luchador-de-siam.jpg",
    fichaImagen: "/images/animales/luchador-de-siam-ficha.jpg",
    cientifico: "Betta Splendens",
    autor: "Regan, 1910",
    descripcion:
      "El pez más famoso de Tailandia. Es muy territorial y se cría desde antaño para apostar en peleas, domesticado en el Reino de Siam. Se alimenta de insectos y larvas, habitan todo el sudeste asiático.",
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
  {
    id: "gamba-de-agua-dulce",
    nombre: "Gamba de agua dulce",
    imagen: "/images/animales/gamba-de-agua-dulce.jpg",
    fichaImagen: "/images/animales/gamba-de-agua-dulce-ficha.jpg",
    cientifico: "Caridina panhai / Neocaridina Davidi ⚠",
    autor: "Macharoenboon, Sutcharit, Siriwut y Jeratthitikul , 2023",
    descripcion:
      "Gambas de agua dulce muy populares en acuarios. Se alimenta de restos orgánicos y algas, por lo que son ideales para limpiar el acuario. (La especie que la representa es Neocaridina Davidi).",
  },
  {
    id: "caracol-mago-blanco",
    nombre: "Caracol mago blanco",
    imagen: "/images/animales/caracol-mago-blanco.jpg",
    fichaImagen: "/images/animales/caracol-mago-blanco-ficha.jpg",
    cientifico: "Filopaludina martensi",
    autor: "Frauenfeld, 1864 (Martens, 1860)",
    descripcion:
      "Caracol gigante de agua dulce que se alimenta de detritos y filtra el agua, es la base del equipo de limpieza. Vive en cursos lentos de Tailandia y otras partes de Indochina. Es unisexual y da a luz directamente. Se le aprecia mucho en la gastronomía del sudeste asiático.",
  },
  {
    id: "caracol-cuerno-de-carnero",
    nombre: "Caracol cuerno de carnero",
    imagen: "/images/animales/caracol-cuerno-de-carnero.jpg",
    fichaImagen: "/images/animales/caracol-cuerno-de-carnero-ficha.jpg",
    cientifico: "Indoplanorbis exustus",
    autor: "Annabdale y Prashad, 1921 (Deshayes, 1833)",
    descripcion:
      "Caracol usado para limpiar algas de cualquier tipo y lugar, que resiste en ambientes adversos al poder respirar aire. Su primo Planorbis se encuentra por casi todo el globo, pero Indoplanorbis es más típico de Asia. Es hermafrodita y coloca bolsitas de huevos pegadas a las hojas.",
  },
]