import Navbar from "@/components/layout/Navbar"
import Header from "@/components/layout/Header"
import DotGridBackground from "@/components/layout/DotGridBackground"
import TicketSeparator from "@/components/separators/TicketSeparator"
import Descripcion from "@/components/sections/descripcion/Descripcion"
import Categorias from "@/components/sections/categorias/Categorias"

export default function App() {
  return (
    <div className="relative isolate min-h-screen bg-black text-white">
      <DotGridBackground />
      <Navbar />
      <Header />
      <TicketSeparator />
      <main>
        <Descripcion />
        <Categorias />
      </main>
    </div>
  )
}