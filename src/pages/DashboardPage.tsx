import { useState, useEffect } from 'react';
import {
  Monitor,
  Wifi,
  WifiOff,
  AlertTriangle,
  Activity,
  TrendingUp,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { mockDevices, mockAlerts, generateBandwidthData } from '@/data/mockData';
import type { BandwidthData } from '@/types';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalDevices: mockDevices.length,
    onlineDevices: mockDevices.filter((d) => d.status === 'Online').length,
    offlineDevices: mockDevices.filter((d) => d.status === 'Offline').length,
    activeAlerts: mockAlerts.filter((a) => a.severity === 'Critical').length,
  });

  const [bandwidthData, setBandwidthData] = useState<BandwidthData[]>(generateBandwidthData());

  useEffect(() => {
    const timer = setInterval(() => {
      setBandwidthData(generateBandwidthData());
      // Simulate real-time stats updates
      setStats((prev) => ({
        ...prev,
        onlineDevices: prev.totalDevices - Math.floor(Math.random() * 3),
        offlineDevices: Math.floor(Math.random() * 3),
        activeAlerts: Math.floor(Math.random() * 5) + 1,
      }));
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const statCards = [
    {
      title: 'إجمالي الأجهزة',
      value: stats.totalDevices,
      icon: Monitor,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-500/10',
      textColor: 'text-blue-400',
    },
    {
      title: 'Online',
      value: stats.onlineDevices,
      icon: Wifi,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-500/10',
      textColor: 'text-green-400',
    },
    {
      title: 'Offline',
      value: stats.offlineDevices,
      icon: WifiOff,
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-500/10',
      textColor: 'text-red-400',
    },
    {
      title: 'التنبيهات النشطة',
      value: stats.activeAlerts,
      icon: AlertTriangle,
      color: 'from-yellow-500 to-yellow-600',
      bgColor: 'bg-yellow-500/10',
      textColor: 'text-yellow-400',
    },
  ];

  const recentAlerts = mockAlerts.slice(0, 5);

  return (
    <div className="space-y-6" dir="rtl">
      {/* Page Title */}
      <div className="flex items-center gap-3">
        <Activity className="text-cyan-400" size={24} />
        <h1 className="text-2xl font-bold">لوحة التحكم</h1>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <div
            key={card.title}
            className="bg-[#111827] border border-white/5 rounded-xl p-5 hover:border-white/10 transition-all duration-300 group"
          >
            <div className="flex items-start justify-between">
              <div className={`p-3 rounded-lg ${card.bgColor}`}>
                <card.icon className={card.textColor} size={24} />
              </div>
              <TrendingUp className="text-gray-600 group-hover:text-cyan-400 transition-colors" size={16} />
            </div>
            <div className="mt-4">
              <p className="text-gray-400 text-sm">{card.title}</p>
              <p className="text-3xl font-bold mt-1">{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bandwidth Chart */}
        <div className="lg:col-span-2 bg-[#111827] border border-white/5 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">استهلاك الباندويث - آخر 24 ساعة</h2>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cyan-400" />
                <span className="text-gray-400">Download</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span className="text-gray-400">Upload</span>
              </div>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={bandwidthData}>
                <defs>
                  <linearGradient id="colorDownload" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorUpload" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="time" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="download"
                  stroke="#22d3ee"
                  fillOpacity={1}
                  fill="url(#colorDownload)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="upload"
                  stroke="#3b82f6"
                  fillOpacity={1}
                  fill="url(#colorUpload)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Alerts */}
        <div className="bg-[#111827] border border-white/5 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">آخر التنبيهات</h2>
          <div className="space-y-3">
            {recentAlerts.map((alert) => (
              <div
                key={alert.id}
                className="p-3 rounded-lg bg-[#0a0f1c] border border-white/5 hover:border-white/10 transition-all"
              >
                <div className="flex items-start gap-3">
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
                    <div className="flex items-center gap-2 mt-1 text-xs text-gray-400">
                      <span>{alert.deviceName}</span>
                      <span>•</span>
                      <span>{new Date(alert.timestamp).toLocaleTimeString('ar-SA')}</span>
                    </div>
                    <span
                      className={`inline-block mt-2 px-2 py-0.5 rounded text-xs ${
                        alert.severity === 'Critical'
                          ? 'bg-red-500/20 text-red-400'
                          : alert.severity === 'Warning'
                          ? 'bg-yellow-500/20 text-yellow-400'
                          : 'bg-blue-500/20 text-blue-400'
                      }`}
                    >
                      {alert.severity}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* System Health */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#111827] border border-white/5 rounded-xl p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">CPU Usage</p>
              <p className="text-2xl font-bold mt-1">45%</p>
            </div>
            <div className="w-12 h-12 rounded-full border-4 border-cyan-500/30 border-t-cyan-400 flex items-center justify-center">
              <span className="text-xs font-bold">45%</span>
            </div>
          </div>
          <div className="mt-3 h-2 bg-[#0a0f1c] rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-500" style={{ width: '45%' }} />
          </div>
        </div>

        <div className="bg-[#111827] border border-white/5 rounded-xl p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">RAM Usage</p>
              <p className="text-2xl font-bold mt-1">58%</p>
            </div>
            <div className="w-12 h-12 rounded-full border-4 border-purple-500/30 border-t-purple-400 flex items-center justify-center">
              <span className="text-xs font-bold">58%</span>
            </div>
          </div>
          <div className="mt-3 h-2 bg-[#0a0f1c] rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500" style={{ width: '58%' }} />
          </div>
        </div>

        <div className="bg-[#111827] border border-white/5 rounded-xl p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Network Load</p>
              <p className="text-2xl font-bold mt-1">1.25 Gbps</p>
            </div>
            <div className="w-12 h-12 rounded-full border-4 border-green-500/30 border-t-green-400 flex items-center justify-center">
              <span className="text-xs font-bold">72%</span>
            </div>
          </div>
          <div className="mt-3 h-2 bg-[#0a0f1c] rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full transition-all duration-500" style={{ width: '72%' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
