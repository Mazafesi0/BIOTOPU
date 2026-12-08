export interface Medida {
  nombre: string
  etiqueta: string
  valor: number
  decimales: number
  unidad: string
  descripcion: string
}

export const parametros = {
  parrafos: [
    "La composición química del acuario trata de ajustarse lo máximo posible a las condiciones que nos encontraríamos en las orillas del río Kok, donde el PH tiende a acidificarse levemente gracias a la materia vegetal que libera taninos constantemente al agua.",
    "El clima caluroso de Tailandia que se genera al estar cercano al ecuador implica que la temperatura media ronde los 25/26 °C, por lo que todas las especies de este biotopo se consideran de clima tropical.",
  ],
  litros: { valor: 60, unidad: "LITROS" },
  temperatura: { valor: 25, unidad: "°C" },
  medidas: [
    {
      nombre: "PH",
      etiqueta: "Acidez del agua",
      valor: 6.8,
      decimales: 1,
      unidad: "",
      descripcion: "Ligeramente ácida",
    },
    {
      nombre: "GH",
      etiqueta: "Dureza del agua",
      valor: 8,
      decimales: 0,
      unidad: "°d",
      descripcion: "Dureza intermedia",
    },
    {
      nombre: "KH",
      etiqueta: "Dureza de carbonatos",
      valor: 5,
      decimales: 0,
      unidad: "°d",
      descripcion: "Dureza intermedia",
    },
  ] as Medida[],
}