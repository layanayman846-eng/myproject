import { useState, type ReactNode } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0f1c] text-white" dir="rtl">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:mr-64 transition-all duration-300">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        <main className="p-4 lg:p-6 pt-20 min-h-screen">
          {children}
        </main>
        <footer className="border-t border-white/5 bg-[#0a0f1c] p-4 text-center text-sm text-gray-500">
          مشروع تخرج - أحمد نايف دماري - إشراف د. فهد باواكد
        </footer>
      </div>
    </div>
  );
}
