export interface Comunidad {
  nombre: string
  nativo: string
  descripcion: string
}

export const localidad = {
  nombre: "Huai Chomphu",
  geografia: {
    titulo: "Geografía",
    parrafos: [
      "Huai Chomphu (ห้วยชมภู) es un tambon (subdistrito administrativo) perteneciente al distrito de Mueang Chiang Rai, en la provincia de Chiang Rai, al norte de Tailandia. Es el entorno geográfico elegido como referencia para el biotopo del río Kok.",
      "La presencia de montañas y cursos fluviales hace que exista una gran variedad de ambientes en distancias relativamente cortas. Esto es interesante para entender al río Kok como parte de un paisaje donde confluyen ecosistemas forestales, agrícolas y acuáticos.",
    ],
  },
  cultura: {
    titulo: "Cultura",
    parrafos: [
      "Huai Chomphu cuenta con diversidad cultural. La zona alberga comunidades de diferentes grupos étnicos de las montañas del norte de Tailandia, con tradiciones, lenguas, vestimentas y formas de vida muy ricos y antiguos.",
      "La administración local identifica principalmente cuatro comunidades:",
    ],
    comunidades: [
      {
        nombre: "Akha",
        nativo: "อาข่า",
        descripcion:
          "Conservan tradiciones de agricultura tradicional, las celebraciones comunitarias, los portales ceremoniales y la artesanía.",
      },
      {
        nombre: "Lahu",
        nativo: "ลาหู่",
        descripcion:
          "Tienen un amplio registro musical y danzas propias, además de celebraciones de Año Nuevo.",
      },
      {
        nombre: "Lisu",
        nativo: "ลีซอ",
        descripcion:
          "Existe una gran cantidad de ejemplos de sus trabajos y elaboraciones textiles, así como celebraciones únicas y particulares.",
      },
      {
        nombre: "Yao",
        nativo: "อิ้วเมี่ยน",
        descripcion:
          "Conocidos por sus bordados, indumentaria tradicional y celebraciones relacionadas en cierto grado con el calendario lunar chino.",
      },
    ] as Comunidad[],
  },

    fotos: [
    {
      title: "Huai Chomphu",
      description: "El paisaje de la zona.",
      image: "/images/localidad/zona-1.jpg",
    },
    {
      title: "El río Kok",
      description: "Una de sus riberas.",
      image: "/images/localidad/zona-2.jpg",
    },
    {
      title: "Akha",
      description: "Comunidad Akha.",
      image: "/images/localidad/akha.jpg",
    },
    {
      title: "Lahu",
      description: "Comunidad Lahu.",
      image: "/images/localidad/lahu.jpg",
    },
    {
      title: "Lisu",
      description: "Comunidad Lisu.",
      image: "/images/localidad/lisu.jpg",
    },
    {
      title: "Yao",
      description: "Comunidad Yao.",
      image: "/images/localidad/yao.jpg",
    },
  ],
}

