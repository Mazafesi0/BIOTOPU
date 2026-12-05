import Navbar from "@/components/layout/Navbar"
import NavBackdrop from "@/components/layout/NavBackdrop"
import Header from "@/components/layout/Header"
import TicketSeparator from "@/components/separators/TicketSeparator"
import Descripcion from "@/components/sections/descripcion/Descripcion"
import Categorias from "@/components/sections/categorias/Categorias"
import CurvedLoopSeparator from "@/components/separators/CurvedLoopSeparator"
import DotGridBackground from "@/components/layout/DotGridBackground"

export default function App() {
  return (
    <div className="relative isolate min-h-screen bg-black text-white">
      <Navbar />
      <NavBackdrop />
      <Header />
      <TicketSeparator />
      <DotGridBackground />
      <main>
        <Descripcion />
        <Categorias />
        <CurvedLoopSeparator />
      </main>
    </div>
  )
}