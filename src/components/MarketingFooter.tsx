import { Link, useNavigate } from 'react-router-dom';
import { useWorkspace } from '../context/WorkspaceContext';
import { Logo } from './Logo';

export function MarketingFooter() {
  const { loadDemoWorkspace } = useWorkspace();
  const navigate = useNavigate();

  const handleExploreDemo = () => {
    loadDemoWorkspace();
    navigate('/app');
  };

  return (
    <footer className="border-t border-slate-800/70 bg-[#080B14]">
      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-2 max-w-sm">
          <div className="flex items-center gap-2.5">
            <Logo className="w-6 h-6" />
            <span className="font-display font-semibold text-sm text-[#F8FAFC]">
              CodeForge Autopilot
            </span>
          </div>
          <p className="text-xs text-[#94A3B8] leading-relaxed">
            Automated open-source repository to Harbor-compatible coding task engineering platform. Interactive frontend preview with illustrative demo datasets.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#94A3B8]">
          <Link to="/platform" className="hover:text-[#F8FAFC] transition-colors">
            Platform
          </Link>
          <Link to="/workflow" className="hover:text-[#F8FAFC] transition-colors">
            Workflow
          </Link>
          <Link to="/architecture" className="hover:text-[#F8FAFC] transition-colors">
            Architecture
          </Link>
          <Link to="/docs" className="hover:text-[#F8FAFC] transition-colors">
            Documentation
          </Link>
          <Link to="/app" className="hover:text-[#F8FAFC] transition-colors">
            Console
          </Link>
          <button
            type="button"
            onClick={handleExploreDemo}
            className="text-[#22D3EE] hover:text-[#F8FAFC] transition-colors cursor-pointer"
          >
            Explore Demo Workspace
          </button>
        </div>
      </div>
    </footer>
  );
}
