import { memo } from "react"

import { OWL_KSEF_SVG } from "@/assets/owlMascotSvg"
import { cn } from "@/lib/utils"
import "@/styles/owlMascot.css"

type OwlSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl"

interface OwlMascotProps {
  size?: OwlSize
  animated?: boolean
  showDocuments?: boolean
  className?: string
}

const sizeClasses: Record<OwlSize, string> = {
  xs: "w-10",
  sm: "w-16",
  md: "w-24",
  lg: "w-32",
  xl: "w-40",
  "2xl": "w-60"
}

const OwlMascot = memo(function OwlMascot({
  size = "md",
  animated = true,
  showDocuments = false,
  className
}: OwlMascotProps) {
  return (
    <div
      className={cn(
        "smart-owl",
        sizeClasses[size],
        !animated && "smart-owl--static",
        !showDocuments && "smart-owl--no-docs",
        className
      )}
      dangerouslySetInnerHTML={{ __html: OWL_KSEF_SVG }}
    />
  )
})

export default OwlMascot
