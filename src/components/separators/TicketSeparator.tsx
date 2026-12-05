import { useState } from "react"
import SplitText from "@/components/reactbits/SplitText"
import TearTicket from "@/components/reactbits/TearTicket"
import { ticketConfig } from "@/config/ticket"

export default function TicketSeparator() {
  const [isTorn, setIsTorn] = useState(false)
  const message = isTorn ? "¡Gracias!" : "Entrada, por favor"

  return (
    <section className="flex flex-col items-center gap-8 overflow-x-clip bg-black px-8 py-20 text-white sm:px-4">
      <SplitText
        key={message}
        text={message}
        className="text-lg tracking-wide text-white/80"
        trigger="load"
      />
      <TearTicket
        image={ticketConfig.image}
        imageAlt={ticketConfig.imageAlt}
        stub={
          <div className="flex flex-col gap-1 p-5 text-left">
            <h3 className="mb-2 whitespace-pre-line text-sm font-semibold">
              {ticketConfig.stub.heading}
            </h3>
            <p className="text-xs opacity-80 mb-1">{ticketConfig.stub.detail}</p>
            <p className="text-xs opacity-80 mb-8">{ticketConfig.stub.detail2}</p>
            <span className="text-xs opacity-80">{ticketConfig.stub.number}</span>
          </div>
        }
        orientation="horizontal"
        className="z-10"
        onTear={() => setIsTorn(true)}
        width={400}
        height={220}
        stubSize={130}
        radius={16}
        holes={12}
        holeSize={6}
        notch={3}
        roughness={0}
        tearAngle={30}
        stretch={30}
        resistance={0.45}
        rotate={4}
        tilt
        tiltMax={9}
        tiltReach={260}
        parallax={6}
        perspective={1000}
        background="#27272a"
        color="#f5f5f5"
        border
        borderWidth={1}
        recenter
      >
        <div className="flex h-full items-end p-4">
          <span className="text-sm font-semibold">{ticketConfig.title}</span>
        </div>
      </TearTicket>
    </section>
  )
}

// import TearTicket from "@/components/reactbits/TearTicket"
// import { useFitWidth } from "@/hooks/useFitWidth"
// import { useLogoImage } from "@/hooks/useLogoImage"
// import { ticketConfig } from "@/config/ticket"

// // Medidas originales del demo de React Bits
// const WIDTH = 460
// const HEIGHT = 250
// const STUB_SIZE = 150
// const BACKGROUND = "#27272a"

// export default function TicketSeparator() {
//   const fitWidth = useFitWidth(WIDTH)
//   const scale = fitWidth / WIDTH

//   const image = useLogoImage({
//     src: ticketConfig.image,
//     width: WIDTH - STUB_SIZE,
//     height: HEIGHT,
//     background: BACKGROUND,
//   })

//   return (
//     <section className="flex justify-center bg-black px-4 py-16 text-white">
//       {/* Caja con el tamaño ya reducido; dentro, el ticket original escalado */}
//       <div style={{ width: WIDTH * scale, height: HEIGHT * scale }}>
//         <div
//           style={{
//             width: WIDTH,
//             height: HEIGHT,
//             transform: `scale(${scale})`,
//             transformOrigin: "top left",
//           }}
//         >
//           <TearTicket
//             image={image}
//             imageAlt={ticketConfig.imageAlt}
//             stub={
//               <div>
//                 <h3>{ticketConfig.stub.heading}</h3>
//                 <p>{ticketConfig.stub.detail}</p>
//                 <span>{ticketConfig.stub.number}</span>
//               </div>
//             }
//             orientation="horizontal"
//             scrim
//             imageRadius={8}
//             width={WIDTH}
//             height={HEIGHT}
//             stubSize={STUB_SIZE}
//             radius={16}
//             holes={12}
//             holeSize={6}
//             notch={3}
//             roughness={0}
//             tearAngle={30}
//             stretch={30}
//             resistance={0.45}
//             rotate={4}
//             tilt
//             tiltMax={9}
//             tiltReach={260}
//             parallax={6}
//             perspective={1000}
//             background={BACKGROUND}
//             color="#f5f5f5"
//             border
//             borderWidth={1}
//             recenter
//           >
//             <span>{ticketConfig.title}</span>
//           </TearTicket>
//         </div>
//       </div>
//     </section>
//   )
// }