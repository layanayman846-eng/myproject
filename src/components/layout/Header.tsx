import { useState, useEffect } from 'react';
import { Menu, Bell, Clock, User } from 'lucide-react';
import { mockAlerts, generateRandomAlert } from '@/data/mockData';
import type { Alert } from '@/types';

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState<Alert[]>(mockAlerts.slice(0, 5));

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      if (Math.random() > 0.7) {
        const newAlert = generateRandomAlert();
        setNotifications((prev) => [newAlert, ...prev].slice(0, 10));
      }
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('ar-SA', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const criticalCount = notifications.filter((n) => n.severity === 'Critical').length;

  return (
    <header className="fixed top-0 left-0 right-0 lg:right-64 h-16 bg-[#111827]/80 backdrop-blur-md border-b border-white/5 z-30 flex items-center justify-between px-4 lg:px-6">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
        >
          <Menu size={24} />
        </button>
        <div className="hidden md:flex items-center gap-2 text-gray-400">
          <Clock size={16} />
          <span className="text-sm font-mono">{formatTime(currentTime)}</span>
          <span className="text-sm">{formatDate(currentTime)}</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            <Bell size={20} />
            {criticalCount > 0 && (
              <span className="absolute top-1 left-1 w-4 h-4 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">
                {criticalCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute left-0 top-full mt-2 w-80 bg-[#1f2937] border border-white/10 rounded-lg shadow-2xl overflow-hidden z-50">
              <div className="p-3 border-b border-white/5 flex items-center justify-between">
                <span className="font-medium text-sm">آخر التنبيهات</span>
                <span className="text-xs text-gray-400">{notifications.length} تنبيه</span>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {notifications.map((alert) => (
                  <div
                    key={alert.id}
                    className="p-3 border-b border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <div className="flex items-start gap-2">
                      <div
                        className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                          alert.severity === 'Critical'
                            ? 'bg-red-500'
                            : alert.severity === 'Warning'
                            ? 'bg-yellow-500'
                            : 'bg-blue-500'
                        }`}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{alert.message}</p>
                        <p className="text-xs text-gray-400 mt-1">
                          {alert.deviceName} • {new Date(alert.timestamp).toLocaleTimeString('ar-SA')}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center">
            <User size={16} className="text-white" />
          </div>
          <span className="hidden md:block text-sm font-medium">المسؤول</span>
        </div>
      </div>
    </header>
  );
}
