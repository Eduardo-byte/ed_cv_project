import { Link } from 'react-router-dom';
import { useApiHealth } from '@/hooks/useApiHealth';
import { PORTFOLIO_ROUTES, PROFILE_INFO } from '@/types/portfolio.type';

interface PortfolioFooterProps {
  isAuthenticated?: boolean;
}

const CURRENT_YEAR = new Date().getFullYear();

export function PortfolioFooter({ isAuthenticated = false }: PortfolioFooterProps) {
  const apiHealth = useApiHealth();

  return (
    <footer className="border-t border-white/10 bg-[#070B14]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
          <span className="studio-btn-gradient flex h-7 w-7 items-center justify-center rounded-lg font-display text-[11px] font-bold text-white">
            EB
          </span>
          <p className="text-xs text-slate-400">
            &copy; {CURRENT_YEAR} {PROFILE_INFO.fullName}. All rights reserved.
          </p>

          {apiHealth === 'online' && (
            <span
              role="status"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>API Online &middot; NestJS 11</span>
            </span>
          )}

          {apiHealth === 'offline' && (
            <span
              role="status"
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-200"
            >
              <span className="h-2 w-2 rounded-full bg-amber-400" aria-hidden="true" />
              <span>API Waking Up</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-5 text-xs font-semibold text-slate-300">
          <Link to={PORTFOLIO_ROUTES.HOME} className="transition-colors hover:text-cyan-300">
            Home
          </Link>
          <Link to={PORTFOLIO_ROUTES.PROJECTS} className="transition-colors hover:text-cyan-300">
            Projects
          </Link>
          <Link to={PORTFOLIO_ROUTES.CV} className="transition-colors hover:text-cyan-300">
            CV
          </Link>
          <Link
            to={isAuthenticated ? PORTFOLIO_ROUTES.DASHBOARD : PORTFOLIO_ROUTES.LOGIN}
            className="transition-colors hover:text-cyan-300"
          >
            {isAuthenticated ? 'Dashboard' : 'Admin Login'}
          </Link>
        </div>
      </div>
    </footer>
  );
}
