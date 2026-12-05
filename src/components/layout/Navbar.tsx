import StaggeredMenu from "@/components/reactbits/StaggeredMenu"
import { categories } from "@/config/categories"

const items = categories.map((c) => ({
  label: c.label,
  ariaLabel: `Ir a ${c.label.toLowerCase()}`,
  link: `#${c.id}`,
}))

export default function Navbar() {
  return (
    <StaggeredMenu
      isFixed
      position="right"
      logoUrl="/images/logo.png"
      items={items}
      displayItemNumbering
      displaySocials={false}
      colors={["#111111", "#2a2a2a"]}
      menuButtonColor="#ffffff"
      openMenuButtonColor="#000000"
      changeMenuColorOnOpen
      accentColor="#5227FF"
    />
  )
}