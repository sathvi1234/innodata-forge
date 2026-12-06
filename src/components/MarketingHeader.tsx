import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Logo } from './Logo';

export function MarketingHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
      isActive ? 'text-[#F8FAFC]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/70 bg-[#080B14]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded-lg"
        >
          <Logo className="w-7 h-7 shrink-0" />
          <span className="font-display font-semibold text-base tracking-tight text-[#F8FAFC]">
            CodeForge Autopilot
          </span>
        </Link>

        {/* Zone 2: Center Navigation Links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          <NavLink to="/platform" className={navLinkClass}>
            Platform
          </NavLink>
          <NavLink to="/workflow" className={navLinkClass}>
            Workflow
          </NavLink>
          <NavLink to="/architecture" className={navLinkClass}>
            Architecture
          </NavLink>
          <Link
            to="/#capabilities"
            className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              location.pathname === '/' && location.hash === '#capabilities'
                ? 'text-[#F8FAFC]'
                : 'text-[#94A3B8] hover:text-[#F8FAFC]'
            }`}
          >
            Features
          </Link>
        </nav>

        {/* Zone 3: Right Actions */}
        <div className="hidden md:flex items-center gap-5 shrink-0">
          <NavLink
            to="/docs"
            className={({ isActive }) =>
              `text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                isActive ? 'text-[#F8FAFC]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`
            }
          >
            Documentation
          </NavLink>
          <Link
            to="/app"
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-white hover:opacity-95 transition-opacity shadow-lg shadow-[#8B5CF6]/20 whitespace-nowrap shrink-0"
          >
            Launch Console
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="md:hidden p-2 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-slate-800/60"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-800/70 bg-[#0D1220] px-6 py-4 flex flex-col gap-3">
          <Link to="/platform" onClick={() => setMobileOpen(false)} className="text-sm text-[#F8FAFC] py-1.5">
            Platform
          </Link>
          <Link to="/workflow" onClick={() => setMobileOpen(false)} className="text-sm text-[#F8FAFC] py-1.5">
            Workflow
          </Link>
          <Link to="/architecture" onClick={() => setMobileOpen(false)} className="text-sm text-[#F8FAFC] py-1.5">
            Architecture
          </Link>
          <Link to="/#capabilities" onClick={() => setMobileOpen(false)} className="text-sm text-[#F8FAFC] py-1.5">
            Features
          </Link>
          <Link to="/docs" onClick={() => setMobileOpen(false)} className="text-sm text-[#F8FAFC] py-1.5">
            Documentation
          </Link>
          <Link
            to="/app"
            onClick={() => setMobileOpen(false)}
            className="mt-1 inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-white"
          >
            Launch Console
          </Link>
        </div>
      )}
    </header>
  );
}
