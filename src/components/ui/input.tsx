import * as React from "react"

import { cn } from "@/lib/utils.js"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-xl border border-slate-600/90 bg-slate-950/85 px-4 text-base text-slate-100 placeholder:text-slate-500 transition-all duration-150 hover:border-slate-500 focus-visible:border-cyan-400 focus-visible:ring-2 focus-visible:ring-cyan-400/30 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
