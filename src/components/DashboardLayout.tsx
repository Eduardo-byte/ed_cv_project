import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Activity,
  BarChart3,
  Bell,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings as SettingsIcon,
} from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/lib/supabaseClient';
import { Drawer, type AlertItem } from '@/components/ui/drawer';
import { Dropdown, DropdownItem } from '@/components/ui/dropdown';
import { getNotifications } from '../../services/notification.service.js';
import type { User } from '@/types/user.type';
import { PORTFOLIO_ROUTES, PROFILE_INFO } from '@/types/portfolio.type';

interface DashboardLayoutProps {
  currentUser: User | null;
}

interface RawNotification {
  id: string;
  title: string;
  message: string;
  createdAt?: string;
  created_at?: string;
  type: 'info' | 'success' | 'warning';
  isRead?: boolean;
}

const SIDEBAR_LINK_BASE =
  'w-full flex items-center gap-3.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400';

const SIDEBAR_LINK_DISABLED = `${SIDEBAR_LINK_BASE} opacity-45 cursor-not-allowed text-slate-500`;

function sidebarLinkClassName({ isActive }: { isActive: boolean }): string {
  return `${SIDEBAR_LINK_BASE} cursor-pointer ${
    isActive
      ? 'studio-btn-gradient text-white shadow-lg shadow-indigo-500/25'
      : 'text-slate-300 hover:bg-white/8 hover:text-white'
  }`;
}

export function DashboardLayout({ currentUser }: DashboardLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isExpanded, setIsExpanded] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isAlertsOpen, setIsAlertsOpen] = useState(false);
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const currentUserId = currentUser?.id;

  useEffect(() => {
    if (!currentUserId) return;
    let isCancelled = false;

    getNotifications()
      .then((data: RawNotification[]) => {
        if (isCancelled) return;
        const mapped: AlertItem[] = data.map((notification) => ({
          id: notification.id,
          title: notification.title,
          description: notification.message,
          time: new Date(
            notification.createdAt ?? notification.created_at ?? Date.now(),
          ).toLocaleTimeString(),
          type: notification.type,
          unread: !notification.isRead,
        }));
        setAlerts(mapped);
      })
      .catch((err) => {
        if (isCancelled) return;
        const errorMessage =
          err instanceof Error ? err.message : 'We could not load your notifications.';
        toast.error(errorMessage);
      });

    return () => {
      isCancelled = true;
    };
  }, [currentUserId]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate(PORTFOLIO_ROUTES.HOME);
  };

  const handleMarkAllAsRead = () => {
    setAlerts((previous) => previous.map((alert) => ({ ...alert, unread: false })));
  };

  const hasUnreadAlerts = alerts.some((alert) => alert.unread);

  const getPageTitle = () => {
    if (location.pathname === PORTFOLIO_ROUTES.DASHBOARD) return 'Workspace Overview';
    if (location.pathname === PORTFOLIO_ROUTES.DASHBOARD_SETTINGS) return 'Workspace Settings';
    if (location.pathname === PORTFOLIO_ROUTES.DASHBOARD_PROJECTS) return 'Projects Manager';
    if (location.pathname === PORTFOLIO_ROUTES.DASHBOARD_MESSAGES) return 'Contact Inbox';
    const parts = location.pathname.split('/').filter(Boolean);
    if (parts.length === 0) return 'Dashboard';
    return parts.map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' / ');
  };

  const navItems = [
    {
      label: 'Overview',
      path: PORTFOLIO_ROUTES.DASHBOARD,
      icon: <LayoutDashboard size={18} aria-hidden="true" />,
      disabled: false,
    },
    {
      label: 'Projects',
      path: PORTFOLIO_ROUTES.DASHBOARD_PROJECTS,
      icon: <FolderKanban size={18} aria-hidden="true" />,
      disabled: false,
    },
    {
      label: 'Messages',
      path: PORTFOLIO_ROUTES.DASHBOARD_MESSAGES,
      icon: <Inbox size={18} aria-hidden="true" />,
      disabled: false,
    },
    {
      label: 'Analytics',
      path: '#analytics',
      icon: <BarChart3 size={18} aria-hidden="true" />,
      disabled: true,
    },
  ];

  const userInitials = (currentUser?.email?.slice(0, 2) ?? 'EB').toUpperCase();

  return (
    <div className="relative flex h-screen w-screen overflow-hidden bg-[#070B14] text-slate-100">
      <div
        aria-hidden="true"
        className="studio-grid-bg pointer-events-none fixed inset-0 opacity-25"
      />

      <aside
        aria-label="Dashboard navigation"
        className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-white/10 bg-[#0B1120]/95 backdrop-blur-xl transition-all duration-300 ease-in-out md:static
          ${isExpanded ? 'w-64' : 'w-20'}
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 px-4">
          <div className="flex items-center gap-3 overflow-hidden">
            <span className="studio-btn-gradient flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-display text-xs font-bold text-white shadow-lg shadow-indigo-500/30">
              EB
            </span>
            {isExpanded && (
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-bold text-white">
                  {PROFILE_INFO.fullName}
                </p>
                <p className="text-[11px] text-cyan-300">Portfolio Admin</p>
              </div>
            )}
          </div>
          <button
            type="button"
            aria-label={isExpanded ? 'Collapse sidebar' : 'Expand sidebar'}
            onClick={() => setIsExpanded((previous) => !previous)}
            className="hidden h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 md:flex"
          >
            {isExpanded ? (
              <ChevronLeft size={14} aria-hidden="true" />
            ) : (
              <ChevronRight size={14} aria-hidden="true" />
            )}
          </button>
        </div>

        <nav className="flex-grow space-y-1.5 overflow-y-auto p-3.5">
          {navItems.map((item) =>
            item.disabled ? (
              <span key={item.label} aria-disabled="true" className={SIDEBAR_LINK_DISABLED}>
                <span className="shrink-0">{item.icon}</span>
                {isExpanded && (
                  <span className="flex flex-1 items-center justify-between truncate">
                    <span>{item.label}</span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-slate-400">
                      Soon
                    </span>
                  </span>
                )}
              </span>
            ) : (
              <NavLink
                key={item.label}
                to={item.path}
                end
                onClick={() => setIsMobileOpen(false)}
                className={sidebarLinkClassName}
              >
                <span className="shrink-0">{item.icon}</span>
                {isExpanded && <span className="truncate">{item.label}</span>}
              </NavLink>
            ),
          )}
        </nav>

        <div className="shrink-0 space-y-1.5 border-t border-white/10 p-3.5">
          <Link
            to={PORTFOLIO_ROUTES.HOME}
            onClick={() => setIsMobileOpen(false)}
            className={`${SIDEBAR_LINK_BASE} text-slate-300 hover:bg-white/8 hover:text-cyan-300`}
          >
            <ExternalLink size={17} className="shrink-0" aria-hidden="true" />
            {isExpanded && <span className="truncate">View Public Site</span>}
          </Link>

          <NavLink
            to={PORTFOLIO_ROUTES.DASHBOARD_SETTINGS}
            end
            onClick={() => setIsMobileOpen(false)}
            className={sidebarLinkClassName}
          >
            <SettingsIcon size={18} className="shrink-0" aria-hidden="true" />
            {isExpanded && <span>Settings</span>}
          </NavLink>
        </div>
      </aside>

      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 z-30 bg-slate-950/70 backdrop-blur-sm transition-opacity md:hidden"
        />
      )}

      <main className="relative z-10 flex h-full min-w-0 flex-grow flex-col">
        <header className="relative z-20 flex h-16 shrink-0 items-center justify-between border-b border-white/10 bg-[#070B14]/80 px-4 backdrop-blur-xl md:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Toggle navigation sidebar"
              onClick={() => setIsMobileOpen((previous) => !previous)}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition-colors hover:bg-white/10 md:hidden"
            >
              <Menu size={18} aria-hidden="true" />
            </button>
            <div className="flex items-center gap-2.5">
              <div className="hidden h-7 w-7 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/15 text-cyan-300 md:flex">
                <Activity size={14} aria-hidden="true" />
              </div>
              <span className="font-display text-sm font-bold tracking-tight text-white md:text-base">
                {getPageTitle()}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open notifications"
              onClick={() => setIsAlertsOpen(true)}
              className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-cyan-400/50 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Bell size={17} aria-hidden="true" />
              {hasUnreadAlerts && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-cyan-400 text-[9px] font-bold text-slate-950">
                  !
                </span>
              )}
            </button>

            <div className="relative">
              <button
                type="button"
                aria-label="Open account menu"
                aria-expanded={isProfileOpen}
                onClick={() => setIsProfileOpen((previous) => !previous)}
                className="studio-btn-gradient flex h-10 w-10 cursor-pointer select-none items-center justify-center rounded-xl font-display text-xs font-bold text-white shadow-md shadow-indigo-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {userInitials}
              </button>

              <Dropdown isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)}>
                <div className="border-b border-white/10 px-3 py-2">
                  <p className="truncate text-xs font-semibold text-white">
                    {currentUser?.name} {currentUser?.lastName}
                  </p>
                  <p className="truncate text-[11px] text-slate-400">{currentUser?.email}</p>
                </div>
                <DropdownItem
                  onClick={() => {
                    navigate(PORTFOLIO_ROUTES.DASHBOARD_SETTINGS);
                    setIsProfileOpen(false);
                  }}
                  icon={<SettingsIcon size={14} aria-hidden="true" />}
                >
                  Settings
                </DropdownItem>
                <DropdownItem
                  onClick={() => {
                    navigate(PORTFOLIO_ROUTES.HOME);
                    setIsProfileOpen(false);
                  }}
                  icon={<ExternalLink size={14} aria-hidden="true" />}
                >
                  View Public Site
                </DropdownItem>
                <DropdownItem
                  onClick={() => {
                    handleSignOut();
                    setIsProfileOpen(false);
                  }}
                  danger
                  icon={<LogOut size={14} aria-hidden="true" />}
                >
                  Sign Out
                </DropdownItem>
              </Dropdown>
            </div>
          </div>
        </header>

        <div className="w-full flex-grow overflow-y-auto p-4 md:p-8">
          <Outlet />
        </div>
      </main>

      <Drawer
        isOpen={isAlertsOpen}
        onClose={() => setIsAlertsOpen(false)}
        alerts={alerts}
        onMarkAllAsRead={handleMarkAllAsRead}
      />
    </div>
  );
}
