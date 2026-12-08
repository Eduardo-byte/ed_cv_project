import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils.js"

const badgeVariants = cva(
  "inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-tight transition-colors",
  {
    variants: {
      variant: {
        default: "border-slate-700/80 bg-slate-800/80 text-slate-200",
        inverted: "border-indigo-400/40 bg-indigo-500/20 text-indigo-200",
        cyan: "border-cyan-400/40 bg-cyan-500/15 text-cyan-200",
        violet: "border-violet-400/40 bg-violet-500/15 text-violet-200",
        success: "border-emerald-400/40 bg-emerald-500/15 text-emerald-200",
        warning: "border-amber-400/40 bg-amber-500/15 text-amber-200",
        danger: "border-rose-400/40 bg-rose-500/15 text-rose-200",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge }
