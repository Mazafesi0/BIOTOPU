import type { EspecieFicha } from "./especies"

export interface Planta extends EspecieFicha {
  id: string
}

export const plantas: Planta[] = [
  {
    id: "salvinia-cucullata",
    nombre: "Salvinia cucullata",
    imagen: "/images/plantas/salvinia.jpg",
    fichaImagen: "/images/plantas/salvinia-ficha.jpg",
  },
  {
    id: "hygrophila-corymbosa",
    nombre: "Hygrophila corymbosa",
    imagen: "/images/plantas/hygrophila.jpg",
    fichaImagen: "/images/plantas/hygrophila-ficha.jpg",
  },
  {
    id: "nymphoides-hydrophyllum",
    nombre: "Nymphoides hydrophyllum",
    imagen: "/images/plantas/nymphoides.jpg",
    fichaImagen: "/images/plantas/nymphoides-ficha.jpg",
  },
  {
    id: "cryptocoryne-albida",
    nombre: "Cryptocoryne albida",
    imagen: "/images/plantas/cryptocoryne.jpg",
    fichaImagen: "/images/plantas/cryptocoryne-ficha.jpg",
  },
  {
    id: "vesicularia-dubyana",
    nombre: "Vesicularia dubyana",
    imagen: "/images/plantas/vesicularia.jpg",
    fichaImagen: "/images/plantas/vesicularia-ficha.jpg",
  },
]
