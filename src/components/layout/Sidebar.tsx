import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Monitor,
  Network,
  Bell,
  Settings,
  X,
  Shield,
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { path: '/dashboard', label: 'لوحة التحكم', icon: LayoutDashboard },
  { path: '/devices', label: 'الأجهزة', icon: Monitor },
  { path: '/network-map', label: 'خريطة الشبكة', icon: Network },
  { path: '/alerts', label: 'التنبيهات', icon: Bell },
  { path: '/settings', label: 'الإعدادات', icon: Settings },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 right-0 h-full w-64 bg-[#111827] border-l border-white/5 z-50 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-6">
          {/* Close button for mobile */}
          <button
            onClick={onClose}
            className="absolute top-4 left-4 lg:hidden text-gray-400 hover:text-white"
          >
            <X size={24} />
          </button>

          {/* Logo */}
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
              <Shield size={20} className="text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">نظام إدارة الشبكة</h1>
              <p className="text-xs text-gray-400">الذكي</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/20 text-cyan-400 border-r-2 border-cyan-400'
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Bottom Status */}
        <div className="absolute bottom-0 right-0 left-0 p-4 border-t border-white/5">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>النظام يعمل</span>
          </div>
        </div>
      </aside>
    </>
  );
}
