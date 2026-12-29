import * as React from "react"
import { cn } from "@/lib/utils"

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "rounded-md border border-rule bg-surface-light text-text-main",
        className
      )}
      {...props}
    />
  )
)
Card.displayName = "Card"

export { Card }
