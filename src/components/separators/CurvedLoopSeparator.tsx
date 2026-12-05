import CurvedLoop from "@/components/reactbits/CurvedLoop"
import { curvedLoopConfig, curvedLoopText } from "@/config/curvedLoop"

interface Props {
  text?: string
}

export default function CurvedLoopSeparator({ text = curvedLoopText }: Props) {
  return (
    <div className="w-full overflow-hidden">
      <CurvedLoop marqueeText={text} {...curvedLoopConfig} />
    </div>
  )
}