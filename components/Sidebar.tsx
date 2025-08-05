import React from 'react';
import { DashboardIcon } from './icons/DashboardIcon';
import { MachineIcon } from './icons/MachineIcon';
import { CalendarIcon } from './icons/CalendarIcon';
import { ReportIcon } from './icons/ReportIcon';
import { SettingsIcon } from './icons/SettingsIcon';
import { BlogIcon } from './icons/BlogIcon';
import { GithubIcon } from './icons/GithubIcon';
import { InstagramIcon } from './icons/InstagramIcon';
import { LinkedinIcon } from './icons/LinkedinIcon';
import { XIcon } from './icons/XIcon';
import { YoutubeIcon } from './icons/YoutubeIcon';


interface SidebarProps {
    activeView: string;
    setActiveView: (view: string) => void;
}

const NavItem: React.FC<{ icon: React.ReactNode; label: string; isActive: boolean; onClick: () => void }> = ({ icon, label, isActive, onClick }) => (
  <li className="px-3">
    <button
      onClick={onClick}
      className={`flex items-center w-full p-3 my-1 rounded-lg transition-colors duration-200 ${
        isActive ? 'bg-brand-primary text-brand-secondary font-bold' : 'text-gray-400 hover:bg-gray-700 hover:text-white'
      }`}
    >
      {icon}
      <span className="ml-4 font-medium">{label}</span>
    </button>
  </li>
);

export const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  const handleNavigation = (view: string) => {
    // Prevent navigation to machine details from sidebar directly
    if (view === 'machineDetails') {
        setActiveView('dashboard');
    } else {
        setActiveView(view);
    }
  };

  return (
    <aside className="w-64 flex-shrink-0 bg-gray-800 border-r border-gray-700 flex flex-col">
      <div className="h-16 flex items-center justify-center px-4 border-b border-gray-700">
         <img src="https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/HNAI%20Title%20-Teal%20%26%20Golden%20Logo%20-%20DESIGN%203%20-%20Raj-07.png" alt="HERE AND NOW AI Logo" className="h-10" />
      </div>
      <nav className="flex-1 py-4">
        <ul>
          <NavItem icon={<DashboardIcon />} label="Dashboard" isActive={activeView === 'dashboard'} onClick={() => handleNavigation('dashboard')} />
          <NavItem icon={<MachineIcon />} label="Machines" isActive={activeView === 'machineDetails'} onClick={() => handleNavigation('machineDetails')} />
          <NavItem icon={<CalendarIcon />} label="Maintenance" isActive={activeView === 'calendar'} onClick={() => handleNavigation('calendar')} />
          <NavItem icon={<ReportIcon />} label="Reports" isActive={activeView === 'reports'} onClick={() => handleNavigation('reports')} />
          <NavItem icon={<SettingsIcon />} label="Settings" isActive={activeView === 'settings'} onClick={() => handleNavigation('settings')} />
        </ul>
      </nav>
      <div className="p-4 border-t border-gray-700">
          <div className="px-3 mb-3">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Follow Us</p>
          </div>
          <div className="flex justify-around items-center text-gray-400 px-3">
            <a href="https://hereandnowai.com/blog" title="Blog" target="_blank" rel="noopener noreferrer" className="hover:text-brand-primary transition-colors"><BlogIcon className="w-5 h-5"/></a>
            <a href="https://www.linkedin.com/company/hereandnowai/" title="LinkedIn" target="_blank" rel="noopener noreferrer" className="hover:text-brand-primary transition-colors"><LinkedinIcon className="w-5 h-5"/></a>
            <a href="https://instagram.com/hereandnow_ai" title="Instagram" target="_blank" rel="noopener noreferrer" className="hover:text-brand-primary transition-colors"><InstagramIcon className="w-5 h-5"/></a>
            <a href="https://github.com/hereandnowai" title="GitHub" target="_blank" rel="noopener noreferrer" className="hover:text-brand-primary transition-colors"><GithubIcon className="w-5 h-5"/></a>
            <a href="https://x.com/hereandnow_ai" title="X" target="_blank" rel="noopener noreferrer" className="hover:text-brand-primary transition-colors"><XIcon className="w-5 h-5"/></a>
            <a href="https://youtube.com/@hereandnow_ai" title="YouTube" target="_blank" rel="noopener noreferrer" className="hover:text-brand-primary transition-colors"><YoutubeIcon className="w-5 h-5"/></a>
          </div>
          <div className="text-center mt-4">
            <p className="text-xs text-gray-500 italic">designed with passion for innovation</p>
          </div>
      </div>
    </aside>
  );
};