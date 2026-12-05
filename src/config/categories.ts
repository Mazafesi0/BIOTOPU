export interface Category {
  id: string
  label: string
}

export const categories: Category[] = [
  { id: "proyecto", label: "PROYECTO" },
  { id: "localidad", label: "LOCALIDAD" },
  { id: "animales", label: "ANIMALES" },
  { id: "plantas", label: "PLANTAS" },
  { id: "parametros", label: "PARÁMETROS" },
]