import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils.js"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-semibold tracking-tight transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B14] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "studio-btn-gradient text-white border border-indigo-400/40 shadow-[0_10px_28px_-10px_rgba(79,70,229,0.75)] hover:shadow-[0_14px_34px_-10px_rgba(6,182,212,0.75)] hover:-translate-y-0.5 active:translate-y-0",
        destructive:
          "bg-rose-600 text-white border border-rose-400/40 shadow-[0_10px_24px_-10px_rgba(225,29,72,0.7)] hover:bg-rose-500 hover:-translate-y-0.5 active:translate-y-0",
        outline:
          "border border-slate-600/90 bg-slate-900/75 text-slate-100 backdrop-blur-md hover:border-cyan-400/70 hover:bg-slate-800/90 hover:text-white shadow-sm",
        secondary:
          "border border-white/10 bg-slate-800/90 text-slate-100 hover:bg-slate-700/90 hover:border-white/20",
        ghost:
          "text-slate-200 hover:bg-white/10 hover:text-white",
        link:
          "text-cyan-400 hover:text-cyan-300 hover:underline underline-offset-4 decoration-cyan-400/70",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 rounded-lg px-3.5 text-xs",
        lg: "h-12 rounded-xl px-7 text-sm",
        icon: "h-10 w-10 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
