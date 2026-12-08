import { Toaster as Sonner } from "sonner"
import { AlertCircle, AlertTriangle, CheckCircle2, Info, Loader2 } from "lucide-react"

type ToasterProps = React.ComponentProps<typeof Sonner>

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <>
      <style>{`
        [data-sonner-toast] {
          align-items: flex-start !important;
        }
        [data-sonner-toast] [data-icon] {
          align-self: flex-start !important;
          margin-top: 2px !important;
        }
      `}</style>
      <Sonner
        theme="dark"
        className="toaster group"
        icons={{
          success: <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />,
          error: <AlertCircle size={18} className="text-rose-400 shrink-0" />,
          warning: <AlertTriangle size={18} className="text-amber-400 shrink-0" />,
          info: <Info size={18} className="text-cyan-400 shrink-0" />,
          loading: <Loader2 size={18} className="text-indigo-400 shrink-0 animate-spin" />,
        }}
        toastOptions={{
          classNames: {
            toast:
              "group toast group-[.toaster]:bg-[#0F172A]/95 group-[.toaster]:backdrop-blur-xl group-[.toaster]:text-slate-100 group-[.toaster]:border group-[.toaster]:border-white/15 group-[.toaster]:shadow-2xl group-[.toaster]:shadow-black/60 group-[.toaster]:rounded-xl group-[.toaster]:text-xs group-[.toaster]:font-medium group-[.toaster]:p-3.5 group-[.toaster]:gap-2.5 group-[.toaster]:items-start",
            description: "group-[.toast]:text-slate-400 group-[.toast]:text-xs",
            actionButton:
              "group-[.toast]:bg-indigo-600 group-[.toast]:text-white group-[.toast]:rounded-lg",
            cancelButton:
              "group-[.toast]:bg-slate-800 group-[.toast]:text-slate-300 group-[.toast]:rounded-lg",
            success:
              "group-[.toaster]:border-emerald-400/40 group-[.toaster]:bg-emerald-950/85 group-[.toaster]:text-emerald-100",
            error:
              "group-[.toaster]:border-rose-400/40 group-[.toaster]:bg-rose-950/85 group-[.toaster]:text-rose-100",
            warning:
              "group-[.toaster]:border-amber-400/40 group-[.toaster]:bg-amber-950/85 group-[.toaster]:text-amber-100",
            info:
              "group-[.toaster]:border-cyan-400/40 group-[.toaster]:bg-slate-900/95 group-[.toaster]:text-slate-100",
          },
        }}
        {...props}
      />
    </>
  )
}

export { Toaster }
