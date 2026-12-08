import Navbar from "@/components/layout/Navbar"
import NavBackdrop from "@/components/layout/NavBackdrop"
import Header from "@/components/layout/Header"
import TicketSeparator from "@/components/separators/TicketSeparator"
import Descripcion from "@/components/sections/descripcion/Descripcion"
import Categorias from "@/components/sections/categorias/Categorias"
import { loopTextFor } from "@/config/curvedLoop"
import Proyecto from "@/components/sections/proyecto/Proyecto"
import Localidad from "@/components/sections/localidad/Localidad"
import Animales from "@/components/sections/animales/Animales"
import Plantas from "@/components/sections/plantas/Plantas"
import Parametros from "@/components/sections/parametros/Parametros"
import Cierre from "@/components/sections/cierre/Cierre"
import Bibliografia from "@/components/layout/Bibliografia"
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
        <CurvedLoopSeparator text={loopTextFor("proyecto")} />
        <Proyecto />
        <CurvedLoopSeparator text={loopTextFor("localidad")} />
        <Localidad />
        <CurvedLoopSeparator text={loopTextFor("animales")} />
        <Animales />
        <CurvedLoopSeparator text={loopTextFor("plantas")} />
        <Plantas />
        <CurvedLoopSeparator text={loopTextFor("parametros")} />
        <Parametros />
        <CurvedLoopSeparator text="✦ CIERRE ✦ 06  " />
        <Cierre />
      </main>
      <Bibliografia />
    </div>
  )
}