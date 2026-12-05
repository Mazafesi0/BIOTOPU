import CategorySection from "@/components/common/CategorySection"
import { proyecto } from "@/data/proyecto"

export default function Proyecto() {
  return (
    <CategorySection id="proyecto" number="01" title="Proyecto">
      {proyecto.parrafos.map((parrafo) => (
        <p key={parrafo}>{parrafo}</p>
      ))}
    </CategorySection>
  )
}