import {
  Bell,
  Box,
  ChevronDown,
  Compass,
  FileBarChart2,
  GitBranch,
  LayoutDashboard,
  Menu,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  User,
  Wrench,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useWorkspace } from '../context/WorkspaceContext';
import { Logo } from './Logo';

const NAV_ITEMS = [
  { label: 'Overview', to: '/app', icon: LayoutDashboard, end: true },
  { label: 'Repositories', to: '/app/repositories', icon: GitBranch },
  { label: 'Feature Discovery', to: '/app/discovery', icon: Compass },
  { label: 'Task Generator', to: '/app/generator', icon: Wrench },
  { label: 'Task Packages', to: '/app/packages', icon: Box },
  { label: 'Validation Center', to: '/app/validation', icon: ShieldCheck },
  { label: 'Reports', to: '/app/reports', icon: FileBarChart2 },
  { label: 'Settings', to: '/app/settings', icon: Settings },
];

export function DashboardLayout() {
  const {
    state,
    repositories,
    featureCandidates,
    selectRepository,
    selectFeature,
    loadDemoWorkspace,
    markAllNotificationsRead,
    setWorkspaceName,
  } = useWorkspace();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [workspaceMenuOpen, setWorkspaceMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [avatarMenuOpen, setAvatarMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const unreadCount = state.activityFeed.filter((e) => !e.read).length;

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: Array<{
      label: string;
      sub: string;
      onSelect: () => void;
    }> = [];

    repositories.forEach((repo) => {
      if (
        repo.slug.toLowerCase().includes(q) ||
        repo.language.toLowerCase().includes(q)
      ) {
        results.push({
          label: repo.slug,
          sub: `Repository · ${repo.language}`,
          onSelect: () => {
            selectRepository(repo.id);
            navigate('/app/repositories');
            setSearchQuery('');
          },
        });
      }
    });

    featureCandidates.forEach((feat) => {
      if (
        feat.title.toLowerCase().includes(q) ||
        feat.description.toLowerCase().includes(q)
      ) {
        results.push({
          label: feat.title,
          sub: `Feature Candidate · ${feat.complexity}`,
          onSelect: () => {
            selectFeature(feat.id);
            navigate('/app/discovery');
            setSearchQuery('');
          },
        });
      }
    });

    NAV_ITEMS.forEach((item) => {
      if (item.label.toLowerCase().includes(q)) {
        results.push({
          label: item.label,
          sub: 'Console Section',
          onSelect: () => {
            navigate(item.to);
            setSearchQuery('');
          },
        });
      }
    });

    return results.slice(0, 6);
  }, [searchQuery, repositories, featureCandidates, navigate, selectRepository, selectFeature]);

  const SidebarContent = (
    <div className="flex flex-col h-full">
      <div className="h-16 px-5 flex items-center justify-between border-b border-slate-800/80">
        <Link to="/" className="flex items-center gap-2.5">
          <Logo className="w-7 h-7" />
          <span className="font-display font-semibold text-sm tracking-tight text-[#F8FAFC]">
            CodeForge
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC]"
          aria-label="Close sidebar"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Console navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#8B5CF6]/15 text-[#F8FAFC] border border-[#8B5CF6]/40'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-slate-800/40 border border-transparent'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-[#22D3EE]' : 'text-[#94A3B8]'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800/80 space-y-3">
        <div className="rounded-xl border border-slate-800 bg-[#080B14] p-3 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono text-[#22D3EE]">DEMO MODE</span>
            <span className="text-[#94A3B8]">Local Preview</span>
          </div>
          <p className="text-[11px] text-[#94A3B8] leading-relaxed">
            Operations simulate repository analysis, Harbor packaging, and test checks using sample data.
          </p>
          <button
            type="button"
            onClick={loadDemoWorkspace}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111827] border border-slate-700 hover:border-[#8B5CF6] text-xs font-medium text-[#F8FAFC] transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6]" />
            Load Demo Preset
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#080B14] text-[#F8FAFC] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-slate-800/80 bg-[#0D1220] sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative w-64 bg-[#0D1220] border-r border-slate-800 h-full z-10">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Console Navigation */}
        <header className="sticky top-0 z-30 h-16 border-b border-slate-800/80 bg-[#080B14]/85 backdrop-blur-xl px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-slate-800/60"
              aria-label="Open sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link to="/" className="lg:hidden flex items-center gap-2">
              <Logo className="w-6 h-6" />
              <span className="font-display font-semibold text-sm">CodeForge</span>
            </Link>

            {/* Workspace Selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setWorkspaceMenuOpen((o) => !o);
                  setNotificationsOpen(false);
                  setAvatarMenuOpen(false);
                }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-800 bg-[#0D1220] hover:border-slate-700 text-xs sm:text-sm font-medium text-[#F8FAFC] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="max-w-[160px] sm:max-w-[220px] truncate">
                  {state.workspaceName}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#94A3B8] shrink-0" />
              </button>

              {workspaceMenuOpen && (
                <div className="absolute left-0 mt-2 w-64 rounded-xl border border-slate-800 bg-[#111827] shadow-2xl p-2 z-40">
                  <div className="px-2.5 py-1.5 text-[11px] font-mono text-[#94A3B8]">
                    Select Demo Workspace
                  </div>
                  {[
                    'Open-Source Benchmark Studio',
                    'Python CLI Task Track',
                    'Cross-Language Validation Lab',
                  ].map((ws) => (
                    <button
                      key={ws}
                      type="button"
                      onClick={() => {
                        setWorkspaceName(ws);
                        setWorkspaceMenuOpen(false);
                      }}
                      className={`w-full text-left px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                        state.workspaceName === ws
                          ? 'bg-[#8B5CF6]/20 text-[#F8FAFC]'
                          : 'text-[#94A3B8] hover:bg-slate-800/70 hover:text-[#F8FAFC]'
                      }`}
                    >
                      {ws}
                    </button>
                  ))}
                  <div className="my-1.5 border-t border-slate-800" />
                  <button
                    type="button"
                    onClick={() => {
                      loadDemoWorkspace();
                      setWorkspaceMenuOpen(false);
                    }}
                    className="w-full text-left px-2.5 py-2 rounded-lg text-xs text-[#22D3EE] hover:bg-slate-800/70 cursor-pointer"
                  >
                    Reload Prepopulated Demo Data
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Search & Right Controls */}
          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="relative hidden md:block w-64 lg:w-80">
              <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search repositories, features, pages..."
                className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-slate-800 bg-[#0D1220] text-xs text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#8B5CF6]"
                aria-label="Search workspace"
              />
              {searchResults.length > 0 && (
                <div className="absolute left-0 right-0 mt-1.5 rounded-xl border border-slate-800 bg-[#111827] shadow-2xl p-1.5 z-50">
                  {searchResults.map((res) => (
                    <button
                      key={`${res.sub}-${res.label}`}
                      type="button"
                      onClick={res.onSelect}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-800/70 transition-colors cursor-pointer"
                    >
                      <p className="text-xs font-medium text-[#F8FAFC] truncate">
                        {res.label}
                      </p>
                      <p className="text-[11px] text-[#94A3B8]">{res.sub}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotificationsOpen((o) => !o);
                  setWorkspaceMenuOpen(false);
                  setAvatarMenuOpen(false);
                }}
                className="relative p-2 rounded-lg border border-slate-800 bg-[#0D1220] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-slate-700 transition-colors cursor-pointer"
                aria-label="Workspace notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#8B5CF6] text-[10px] font-mono text-white flex items-center justify-center tabular-nums">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-800 bg-[#111827] shadow-2xl p-3 z-40">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
                    <span className="text-xs font-semibold text-[#F8FAFC]">
                      Workspace Activity
                    </span>
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="text-[11px] text-[#22D3EE] hover:underline cursor-pointer"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {state.activityFeed.slice(0, 5).map((evt) => (
                      <div
                        key={evt.id}
                        className="rounded-lg bg-[#080B14]/70 px-3 py-2 border border-slate-800/80"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-[#F8FAFC]">
                            {evt.action}
                          </span>
                          <span className="text-[10px] text-[#94A3B8] shrink-0">
                            {evt.timestamp}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#94A3B8] mt-0.5 line-clamp-2">
                          {evt.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Anonymous User Avatar */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setAvatarMenuOpen((o) => !o);
                  setNotificationsOpen(false);
                  setWorkspaceMenuOpen(false);
                }}
                className="w-8 h-8 rounded-lg border border-slate-700 bg-gradient-to-br from-[#8B5CF6]/30 to-[#22D3EE]/20 flex items-center justify-center text-[#F8FAFC] hover:border-[#8B5CF6] transition-colors cursor-pointer"
                aria-label="Workspace profile menu"
              >
                <User className="w-4 h-4" />
              </button>

              {avatarMenuOpen && (
                <div className="absolute right-0 mt-2 w-52 rounded-xl border border-slate-800 bg-[#111827] shadow-2xl p-2 z-40">
                  <div className="px-2.5 py-1.5 border-b border-slate-800 mb-1">
                    <p className="text-xs font-medium text-[#F8FAFC]">Demo Operator</p>
                    <p className="text-[11px] text-[#94A3B8]">Local Session · No Auth</p>
                  </div>
                  <Link
                    to="/app/settings"
                    onClick={() => setAvatarMenuOpen(false)}
                    className="block px-2.5 py-2 rounded-lg text-xs text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-slate-800/70"
                  >
                    Workspace Settings
                  </Link>
                  <Link
                    to="/docs"
                    onClick={() => setAvatarMenuOpen(false)}
                    className="block px-2.5 py-2 rounded-lg text-xs text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-slate-800/70"
                  >
                    Documentation
                  </Link>
                  <Link
                    to="/"
                    onClick={() => setAvatarMenuOpen(false)}
                    className="block px-2.5 py-2 rounded-lg text-xs text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-slate-800/70"
                  >
                    Exit to Public Site
                  </Link>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Active Page Viewport */}
        <main className="flex-1 p-5 sm:p-8 max-w-[1440px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
