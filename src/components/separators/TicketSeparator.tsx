import { useEffect, useRef, useState, type CSSProperties } from "react"
import SplitText from "@/components/reactbits/SplitText"
import TearTicket from "@/components/reactbits/TearTicket"
import { ticketConfig } from "@/config/ticket"
import { registerPageLoadCount } from "@/lib/registerPageLoad"

const confettiColors = ["#f87171", "#facc15", "#4ade80", "#60a5fa", "#c084fc"]
const confettiEmojis = ["🐠", "🦐", "🐚", "🌿"]
const confettiPiecesCount = 32
const confettiPieces = Array.from({ length: confettiPiecesCount }, (_, index) => {
  const side = index % 2 === 0 ? "left" : "right"
  const groupIndex = Math.floor(index / 2)
  const spread = 30 + (groupIndex % 4) * 10 + (groupIndex % 2) * 5

  return {
    side,
    x: `${side === "left" ? spread : -spread}vw`,
    y: `${((groupIndex * 47) % 200) - 100}px`,
    top: `${12 + ((groupIndex * 31) % 76)}%`,
    rotation: `${(index % 2 === 0 ? 1 : -1) * (180 + index * 12)}deg`,
    color: confettiColors[index % confettiColors.length],
    emoji: index % 5 === 0 ? confettiEmojis[Math.floor(index / 5) % confettiEmojis.length] : null,
    delay: `${(index % 6) * 35}ms`,
  }
})

type ConfettiStyle = CSSProperties & {
  "--confetti-x": string
  "--confetti-y": string
  "--confetti-rotation": string
  "--confetti-delay": string
}

export default function TicketSeparator() {
  const [isTorn, setIsTorn] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [ticketNumber, setTicketNumber] = useState<string | null>(null)
  const [counterError, setCounterError] = useState(false)
  const counterRequestRef = useRef<Promise<string> | null>(null)
  const message = isTorn ? "¡Gracies!" : "Entrada, por favor"

  useEffect(() => {
    let active = true
    counterRequestRef.current ??= registerPageLoadCount()

    counterRequestRef.current
      .then((number) => {
        if (active) setTicketNumber(number)
      })
      .catch((error: unknown) => {
        if (!active) return
        console.error("Could not assign a ticket number.", error)
        setCounterError(true)
      })

    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!showConfetti) return

    const timeout = window.setTimeout(() => setShowConfetti(false), 1500)
    return () => window.clearTimeout(timeout)
  }, [showConfetti])

  return (
    <section className="flex flex-col items-center gap-8 overflow-x-clip bg-black px-8 py-20 text-white sm:px-4">
      <SplitText
        key={message}
        text={message}
        className="text-lg tracking-wide text-white/80"
        trigger="load"
      />
      <div className="relative flex w-full justify-center">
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
              <span className="text-xs opacity-80">
                Nº {(ticketNumber ?? String(ticketConfig.stub.number)).padStart(6, "0")}
              </span>
            </div>
          }
          orientation="horizontal"
          className="z-10"
          onTear={() => {
            setIsTorn(true)
            setShowConfetti(true)
          }}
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
        {showConfetti && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-screen -translate-x-1/2 overflow-visible"
          >
            {confettiPieces.map((piece, index) => (
              <span
                key={index}
                className={`ticket-confetti-piece absolute ${
                  piece.emoji
                    ? "text-2xl leading-none"
                    : "h-2.5 w-1.5 rounded-[1px]"
                } opacity-0`}
                style={
                  {
                    "--confetti-x": piece.x,
                    "--confetti-y": piece.y,
                    "--confetti-rotation": piece.rotation,
                    "--confetti-delay": piece.delay,
                    left: piece.side === "left" ? "0.75rem" : "auto",
                    right: piece.side === "right" ? "0.75rem" : "auto",
                    top: piece.top,
                    backgroundColor: piece.emoji ? "transparent" : piece.color,
                  } as ConfettiStyle
                }
              >
                {piece.emoji}
              </span>
            ))}
          </div>
        )}
      </div>
      {counterError ? (
        <p role="alert" className="text-center text-xs text-red-300">
          No se pudo asignar el número del ticket. Comprueba la configuración del contador y recarga la página.
        </p>
      ) : ticketNumber === null ? (
        <p role="status" className="text-center text-xs text-white/50">
          Asignando número de entrada…
        </p>
      ) : null}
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