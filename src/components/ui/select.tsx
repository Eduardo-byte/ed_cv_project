import * as React from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils.js"

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div className="relative w-full">
        <select
          className={cn(
            "flex h-11 w-full appearance-none rounded-xl border border-slate-600/90 bg-slate-950/90 px-4 pr-10 text-base text-slate-100 transition-all duration-150 hover:border-slate-500 focus-visible:border-cyan-400 focus-visible:ring-2 focus-visible:ring-cyan-400/30 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer",
            className
          )}
          ref={ref}
          {...props}
        >
          {children}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400">
          <ChevronDown size={16} aria-hidden="true" />
        </div>
      </div>
    )
  }
)
Select.displayName = "Select"

export { Select }
