import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrainCircuitIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
interface SidebarLinkProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  active: boolean;
  collapsed: boolean;
  onNavigate: () => void;
}
const SidebarLink: React.FC<SidebarLinkProps> = ({
  to,
  icon,
  label,
  active,
  collapsed,
  onNavigate
}) => <Link to={to} onClick={onNavigate} className={`flex items-center px-3 py-2 text-sm font-medium rounded-xl transition-colors ${active ? 'bg-[#EA3A70] text-white' : 'text-indigo-200 hover:bg-indigo-800/50 hover:text-white'}`}>
    {icon}
    {!collapsed && <span className="ml-3">{label}</span>}
  </Link>;
export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const location = useLocation();
  const currentPath = location.pathname;
  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };
  const handleNavigate = () => {
    if (window.innerWidth < 768) {
      setIsCollapsed(true);
    }
  };
  return <div className={`h-screen bg-[#0A0826] transition-all duration-300 ${isCollapsed && !isHovered ? 'w-16' : 'w-64'}`} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
      <div className="h-screen overflow-y-auto py-4 px-3 flex flex-col">
        <div className="flex items-center justify-between mb-6">
          {(!isCollapsed || isHovered) && <div className="text-xl font-bold text-white">Holistik</div>}
          <button onClick={toggleSidebar} className="p-2 rounded-full bg-[#1E1B3F] text-white hover:bg-[#EA3A70]/20 transition-colors" aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
            {isCollapsed ? <ChevronRightIcon size={16} /> : <ChevronLeftIcon size={16} />}
          </button>
        </div>
        <nav className="space-y-6">
          {/* eBranch Navigation Section */}
          <div className="space-y-1">
            <div className="px-3 mb-2">
              <h3 className={`text-xs font-semibold text-indigo-400 uppercase tracking-wider ${isCollapsed && !isHovered ? 'sr-only' : ''}`}>
                eBranch Platform
              </h3>
            </div>
            <SidebarLink to="/ebranch" icon={<BrainCircuitIcon className="h-5 w-5" />} label="eBranch Home" active={currentPath === '/ebranch'} collapsed={isCollapsed && !isHovered} onNavigate={handleNavigate} />
          </div>
        </nav>
      </div>
    </div>;
}