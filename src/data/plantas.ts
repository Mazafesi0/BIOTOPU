import type { EspecieFicha } from "./especies"

export interface Planta extends EspecieFicha {
  id: string
}

export const plantas: Planta[] = [
  {
    id: "salvinia-cucullata",
    nombre: "Salvinia cucullata",
  },
  {
    id: "hygrophila-corymbosa",
    nombre: "Hygrophila corymbosa",
  },
  {
    id: "nymphoides-hydrophyllum",
    nombre: "Nymphoides hydrophyllum",
  },
  {
    id: "cryptocoryne-albida",
    nombre: "Cryptocoryne albida",
  },
  {
    id: "vesicularia-dubyana",
    nombre: "Vesicularia dubyana",
  },
]
