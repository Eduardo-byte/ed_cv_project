import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Download, LayoutDashboard, Lock, Menu, X } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { downloadGeneratedCV } from '@/lib/cvPdf';
import { cn, scrollToSection } from '@/lib/utils';
import { PORTFOLIO_ROUTES, PROFILE_INFO } from '@/types/portfolio.type';

interface PortfolioHeaderProps {
  isAuthenticated?: boolean;
}

interface NavEntry {
  id: string;
  label: string;
  href: string;
  isAnchor?: boolean;
}

const NAV_ITEMS: readonly NavEntry[] = [
  { id: 'home', label: 'Home', href: PORTFOLIO_ROUTES.HOME },
  { id: 'skills', label: 'Skills', href: '#skills', isAnchor: true },
  { id: 'about', label: 'About', href: '#about', isAnchor: true },
  { id: 'projects', label: 'Projects', href: PORTFOLIO_ROUTES.PROJECTS },
  { id: 'cv', label: 'CV', href: PORTFOLIO_ROUTES.CV },
  { id: 'contact', label: 'Contact', href: '#contact', isAnchor: true },
];

export function PortfolioHeader({ isAuthenticated = false }: PortfolioHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  const handleAnchorNavigation = (sectionId: string) => {
    setIsMenuOpen(false);
    if (location.pathname === PORTFOLIO_ROUTES.HOME) {
      scrollToSection(sectionId);
      return;
    }
    navigate(`${PORTFOLIO_ROUTES.HOME}#${sectionId}`);
  };

  const handleDownloadCV = async () => {
    try {
      await downloadGeneratedCV();
      toast.success('Your CV PDF download has started.');
    } catch {
      toast.error('We could not generate your CV right now. Please try again.');
    }
  };

  const adminRoute = isAuthenticated ? PORTFOLIO_ROUTES.DASHBOARD : PORTFOLIO_ROUTES.LOGIN;
  const adminLabel = isAuthenticated ? 'Dashboard' : 'Admin';

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070B14]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          to={PORTFOLIO_ROUTES.HOME}
          onClick={() => setIsMenuOpen(false)}
          className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <span className="studio-btn-gradient flex h-9 w-9 items-center justify-center rounded-xl font-display text-xs font-bold text-white shadow-lg shadow-indigo-500/30">
            EB
          </span>
          <span className="font-display text-sm font-bold tracking-tight text-white sm:text-base">
            {PROFILE_INFO.fullName}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isCurrentPage = !item.isAnchor && location.pathname === item.href;

            if (item.isAnchor) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleAnchorNavigation(item.id)}
                  className="cursor-pointer rounded-lg px-3.5 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/8 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  {item.label}
                </button>
              );
            }

            return (
              <Link
                key={item.id}
                to={item.href}
                aria-current={isCurrentPage ? 'page' : undefined}
                className={cn(
                  'rounded-lg px-3.5 py-2 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400',
                  isCurrentPage
                    ? 'border border-cyan-400/35 bg-cyan-500/15 text-cyan-200 underline decoration-cyan-400 decoration-2 underline-offset-4'
                    : 'text-slate-300 hover:bg-white/8 hover:text-white',
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleDownloadCV}
            className="hidden gap-1.5 sm:inline-flex"
          >
            <Download size={14} aria-hidden="true" />
            <span>Download CV</span>
          </Button>

          <Button asChild size="sm" className="hidden gap-1.5 sm:inline-flex">
            <Link to={adminRoute}>
              {isAuthenticated ? (
                <LayoutDashboard size={14} aria-hidden="true" />
              ) : (
                <Lock size={14} aria-hidden="true" />
              )}
              <span>{adminLabel}</span>
            </Link>
          </Button>

          <button
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setIsMenuOpen((previous) => !previous)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-100 transition-colors hover:border-cyan-400/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 md:hidden"
          >
            {isMenuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-white/10 bg-[#0B1120]/95 px-4 py-4 backdrop-blur-xl md:hidden"
        >
          <ul className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const isCurrentPage = !item.isAnchor && location.pathname === item.href;
              return (
                <li key={item.id}>
                  {item.isAnchor ? (
                    <button
                      type="button"
                      onClick={() => handleAnchorNavigation(item.id)}
                      className="block w-full cursor-pointer rounded-xl border border-transparent px-3.5 py-2.5 text-left text-sm font-medium text-slate-200 transition-colors hover:bg-white/8 hover:text-white"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <Link
                      to={item.href}
                      aria-current={isCurrentPage ? 'page' : undefined}
                      onClick={() => setIsMenuOpen(false)}
                      className={cn(
                        'block w-full rounded-xl border px-3.5 py-2.5 text-sm font-medium',
                        isCurrentPage
                          ? 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200 underline decoration-cyan-400 underline-offset-4'
                          : 'border-transparent text-slate-200 hover:bg-white/8 hover:text-white',
                      )}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                handleDownloadCV();
                setIsMenuOpen(false);
              }}
              className="w-full gap-2"
            >
              <Download size={14} aria-hidden="true" />
              <span>Download CV</span>
            </Button>

            <Button asChild className="w-full gap-2">
              <Link to={adminRoute} onClick={() => setIsMenuOpen(false)}>
                {isAuthenticated ? (
                  <LayoutDashboard size={14} aria-hidden="true" />
                ) : (
                  <Lock size={14} aria-hidden="true" />
                )}
                <span>{adminLabel}</span>
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
