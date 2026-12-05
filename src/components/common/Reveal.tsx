import AnimatedContent, {
  type AnimatedContentProps,
} from "@/components/reactbits/AnimatedContent"
import { revealConfig } from "@/config/animation"

export default function Reveal(props: AnimatedContentProps) {
  return <AnimatedContent {...revealConfig} {...props} />
}