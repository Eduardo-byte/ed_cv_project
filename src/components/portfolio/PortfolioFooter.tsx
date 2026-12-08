import { Link } from 'react-router-dom';
import { PORTFOLIO_ROUTES, PROFILE_INFO } from '@/types/portfolio.type';

interface PortfolioFooterProps {
  isAuthenticated?: boolean;
}

const CURRENT_YEAR = new Date().getFullYear();

export function PortfolioFooter({ isAuthenticated = false }: PortfolioFooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#070B14]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <div className="flex items-center gap-3">
          <span className="studio-btn-gradient flex h-7 w-7 items-center justify-center rounded-lg font-display text-[11px] font-bold text-white">
            EB
          </span>
          <p className="text-xs text-slate-400">
            &copy; {CURRENT_YEAR} {PROFILE_INFO.fullName}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-5 text-xs font-semibold text-slate-300">
          <Link to={PORTFOLIO_ROUTES.HOME} className="transition-colors hover:text-cyan-300">
            Home
          </Link>
          <Link to={PORTFOLIO_ROUTES.PROJECTS} className="transition-colors hover:text-cyan-300">
            Projects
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
