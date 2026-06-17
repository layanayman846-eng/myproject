import { useState, useEffect } from 'react';
import {
  Bell,
  AlertTriangle,
  WifiOff,
  TrendingUp,
  ShieldAlert,
  Filter,
  X,
} from 'lucide-react';
import { mockAlerts, generateRandomAlert } from '@/data/mockData';
import type { Alert } from '@/types';

type SeverityFilter = 'All' | 'Critical' | 'Warning' | 'Info';
type TypeFilter = 'All' | 'Device Down' | 'High Bandwidth' | 'Suspicious Port Access';

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  const [severityFilter, setSeverityFilter] = useState<SeverityFilter>('All');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('All');
  const [toasts, setToasts] = useState<Alert[]>([]);

  // Auto-generate alerts periodically
  useEffect(() => {
    const timer = setInterval(() => {
      if (Math.random() > 0.6) {
        const newAlert = generateRandomAlert();
        setAlerts((prev) => [newAlert, ...prev]);
        // Show toast
        setToasts((prev) => [newAlert, ...prev].slice(0, 3));
        // Remove toast after 5 seconds
        setTimeout(() => {
          setToasts((prev) => prev.filter((t) => t.id !== newAlert.id));
        }, 5000);
      }
    }, 15000);
    return () => clearInterval(timer);
  }, []);

  const filteredAlerts = alerts.filter((alert) => {
    const matchesSeverity = severityFilter === 'All' || alert.severity === severityFilter;
    const matchesType = typeFilter === 'All' || alert.type === typeFilter;
    return matchesSeverity && matchesType;
  });

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'Device Down':
        return <WifiOff size={20} />;
      case 'High Bandwidth':
        return <TrendingUp size={20} />;
      case 'Suspicious Port Access':
        return <ShieldAlert size={20} />;
      default:
        return <AlertTriangle size={20} />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return {
          bg: 'bg-red-500/10',
          border: 'border-red-500/20',
          text: 'text-red-400',
          icon: 'text-red-400',
          badge: 'bg-red-500/20 text-red-400',
        };
      case 'Warning':
        return {
          bg: 'bg-yellow-500/10',
          border: 'border-yellow-500/20',
          text: 'text-yellow-400',
          icon: 'text-yellow-400',
          badge: 'bg-yellow-500/20 text-yellow-400',
        };
      case 'Info':
        return {
          bg: 'bg-blue-500/10',
          border: 'border-blue-500/20',
          text: 'text-blue-400',
          icon: 'text-blue-400',
          badge: 'bg-blue-500/20 text-blue-400',
        };
      default:
        return {
          bg: 'bg-gray-500/10',
          border: 'border-gray-500/20',
          text: 'text-gray-400',
          icon: 'text-gray-400',
          badge: 'bg-gray-500/20 text-gray-400',
        };
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'Device Down':
        return 'انقطاع جهاز';
      case 'High Bandwidth':
        return 'استهلاك مرتفع';
      case 'Suspicious Port Access':
        return 'وصول مشبوه';
      default:
        return type;
    }
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Bell className="text-cyan-400" size={24} />
          <h1 className="text-2xl font-bold">التنبيهات</h1>
          <span className="bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded text-sm">
            {alerts.length}
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <span>يتم تحديث التنبيهات تلقائياً</span>
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#111827] border border-red-500/20 rounded-xl p-5">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-red-500/10 rounded-lg">
              <AlertTriangle className="text-red-400" size={24} />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Critical</p>
              <p className="text-2xl font-bold text-red-400">
                {alerts.filter((a) => a.severity === 'Critical').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[#111827] border border-yellow-500/20 rounded-xl p-5">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-yellow-500/10 rounded-lg">
              <AlertTriangle className="text-yellow-400" size={24} />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Warning</p>
              <p className="text-2xl font-bold text-yellow-400">
                {alerts.filter((a) => a.severity === 'Warning').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[#111827] border border-blue-500/20 rounded-xl p-5">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-500/10 rounded-lg">
              <Bell className="text-blue-400" size={24} />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Info</p>
              <p className="text-2xl font-bold text-blue-400">
                {alerts.filter((a) => a.severity === 'Info').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <div className="flex items-center gap-2 text-gray-400">
          <Filter size={16} />
          <span className="text-sm">تصفية حسب:</span>
        </div>
        <select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value as SeverityFilter)}
          className="px-3 py-1.5 bg-[#111827] border border-white/10 rounded-lg focus:outline-none focus:border-cyan-500 text-white text-sm appearance-none cursor-pointer"
        >
          <option value="All">جميع المستويات</option>
          <option value="Critical">Critical</option>
          <option value="Warning">Warning</option>
          <option value="Info">Info</option>
        </select>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as TypeFilter)}
          className="px-3 py-1.5 bg-[#111827] border border-white/10 rounded-lg focus:outline-none focus:border-cyan-500 text-white text-sm appearance-none cursor-pointer"
        >
          <option value="All">جميع الأنواع</option>
          <option value="Device Down">انقطاع جهاز</option>
          <option value="High Bandwidth">استهلاك مرتفع</option>
          <option value="Suspicious Port Access">وصول مشبوه</option>
        </select>
      </div>

      {/* Alerts List */}
      <div className="space-y-3">
        {filteredAlerts.map((alert) => {
          const colors = getSeverityColor(alert.severity);
          return (
            <div
              key={alert.id}
              className={`${colors.bg} border ${colors.border} rounded-xl p-5 hover:border-opacity-50 transition-all`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${colors.bg}`}>
                  <div className={colors.icon}>{getAlertIcon(alert.type)}</div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-medium mb-1">{alert.message}</h3>
                      <div className="flex items-center gap-3 text-sm text-gray-400">
                        <span>{alert.deviceName}</span>
                        <span>•</span>
                        <span className="font-mono">{alert.deviceIp}</span>
                        {alert.port && (
                          <>
                            <span>•</span>
                            <span className="font-mono">Port: {alert.port}</span>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className={`px-2 py-1 rounded text-xs ${colors.badge}`}>
                        {alert.severity}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-3 text-xs text-gray-500">
                    <span className={colors.text}>{getTypeLabel(alert.type)}</span>
                    <span>•</span>
                    <span>{new Date(alert.timestamp).toLocaleString('ar-SA')}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {filteredAlerts.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <Bell size={48} className="mx-auto mb-4 opacity-50" />
            <p>لا توجد تنبيهات مطابقة لمعايير التصفية</p>
          </div>
        )}
      </div>

      {/* Toast Notifications */}
      <div className="fixed bottom-4 left-4 z-50 space-y-2">
        {toasts.map((toast) => {
          const colors = getSeverityColor(toast.severity);
          return (
            <div
              key={toast.id}
              className={`${colors.bg} border ${colors.border} rounded-lg p-4 shadow-2xl backdrop-blur-sm max-w-sm animate-slide-in-left`}
            >
              <div className="flex items-start gap-3">
                <div className={colors.icon}>{getAlertIcon(toast.type)}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{toast.message}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {toast.deviceName} • {new Date(toast.timestamp).toLocaleTimeString('ar-SA')}
                  </p>
                </div>
                <button
                  onClick={() => dismissToast(toast.id)}
                  className="p-1 hover:bg-white/10 rounded transition-colors flex-shrink-0"
                >
                  <X size={14} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
