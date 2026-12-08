import * as React from "react";

interface DropdownProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export function Dropdown({ isOpen, onClose, children }: DropdownProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={containerRef}
      className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-white/15 bg-[#0F172A]/95 backdrop-blur-xl shadow-2xl shadow-black/60 z-50 p-1.5"
    >
      <div className="space-y-1">
        {children}
      </div>
    </div>
  );
}

interface DropdownItemProps {
  onClick: () => void;
  icon?: React.ReactNode;
  children: React.ReactNode;
  disabled?: boolean;
  danger?: boolean;
}

export function DropdownItem({ onClick, icon, children, disabled = false, danger = false }: DropdownItemProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400
        ${disabled ? 'opacity-40 cursor-not-allowed text-slate-500' : 'cursor-pointer'}
        ${danger
          ? 'text-rose-400 hover:bg-rose-500/15 hover:text-rose-300'
          : 'text-slate-200 hover:bg-white/10 hover:text-white'
        }
      `}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span className="truncate">{children}</span>
    </button>
  );
}
