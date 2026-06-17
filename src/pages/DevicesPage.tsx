import { useState } from 'react';
import {
  Monitor,
  Search,
  Filter,
  RefreshCw,
  Router,
  Server,
  Laptop,
} from 'lucide-react';
import { mockDevices } from '@/data/mockData';
import type { Device } from '@/types';

type DeviceType = 'All' | 'Router' | 'Switch' | 'PC' | 'Server';
type DeviceStatus = 'All' | 'Online' | 'Offline';

export default function DevicesPage() {
  const [devices, setDevices] = useState<Device[]>(mockDevices);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<DeviceType>('All');
  const [statusFilter, setStatusFilter] = useState<DeviceStatus>('All');
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanRange, setScanRange] = useState('192.168.1.1 - 192.168.1.254');
  const [showScanModal, setShowScanModal] = useState(false);

  const filteredDevices = devices.filter((device) => {
    const matchesSearch =
      device.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      device.ip.includes(searchTerm) ||
      device.macAddress.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'All' || device.type === typeFilter;
    const matchesStatus = statusFilter === 'All' || device.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case 'Router':
        return <Router size={18} />;
      case 'Switch':
        return <Monitor size={18} />;
      case 'Server':
        return <Server size={18} />;
      case 'PC':
        return <Laptop size={18} />;
      default:
        return <Monitor size={18} />;
    }
  };

  const startScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    setShowScanModal(false);

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          // Add random devices after scan
          const newDevices: Device[] = [];
          const types: Device['type'][] = ['PC', 'Server', 'Router', 'Switch'];
          const count = Math.floor(Math.random() * 3) + 1;
          for (let i = 0; i < count; i++) {
            const randomIp = `192.168.1.${Math.floor(Math.random() * 254) + 1}`;
            newDevices.push({
              id: Date.now().toString() + i,
              name: `Discovered-${types[Math.floor(Math.random() * types.length)]}-${Math.floor(Math.random() * 100)}`,
              ip: randomIp,
              macAddress: `00:1A:2B:3C:${Math.floor(Math.random() * 99).toString(16).toUpperCase()}:${Math.floor(Math.random() * 99).toString(16).toUpperCase()}`,
              type: types[Math.floor(Math.random() * types.length)],
              status: Math.random() > 0.3 ? 'Online' : 'Offline',
              lastResponse: Math.random() > 0.3 ? `${Math.floor(Math.random() * 10)} ms` : 'Timeout',
              cpuUsage: Math.floor(Math.random() * 100),
              ramUsage: Math.floor(Math.random() * 100),
            });
          }
          setDevices((prev) => [...prev, ...newDevices]);
          return 100;
        }
        return prev + Math.floor(Math.random() * 10) + 5;
      });
    }, 300);
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Monitor className="text-cyan-400" size={24} />
          <h1 className="text-2xl font-bold">الأجهزة</h1>
          <span className="bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded text-sm">
            {devices.length}
          </span>
        </div>
        <button
          onClick={() => setShowScanModal(true)}
          disabled={isScanning}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-lg transition-all disabled:opacity-50"
        >
          <RefreshCw size={18} className={isScanning ? 'animate-spin' : ''} />
          {isScanning ? 'جاري الفحص...' : 'فحص الشبكة'}
        </button>
      </div>

      {/* Scan Progress */}
      {isScanning && (
        <div className="bg-[#111827] border border-white/5 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">جاري فحص النطاق: {scanRange}</span>
            <span className="text-sm font-medium text-cyan-400">{scanProgress}%</span>
          </div>
          <div className="h-2 bg-[#0a0f1c] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-300"
              style={{ width: `${scanProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="بحث بالاسم، IP، أو MAC Address..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pr-10 pl-4 py-2.5 bg-[#111827] border border-white/10 rounded-lg focus:outline-none focus:border-cyan-500 text-white placeholder-gray-500"
          />
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Filter className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as DeviceType)}
              className="pr-10 pl-4 py-2.5 bg-[#111827] border border-white/10 rounded-lg focus:outline-none focus:border-cyan-500 text-white appearance-none cursor-pointer"
            >
              <option value="All">جميع الأنواع</option>
              <option value="Router">Router</option>
              <option value="Switch">Switch</option>
              <option value="PC">PC</option>
              <option value="Server">Server</option>
            </select>
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as DeviceStatus)}
            className="px-4 py-2.5 bg-[#111827] border border-white/10 rounded-lg focus:outline-none focus:border-cyan-500 text-white appearance-none cursor-pointer"
          >
            <option value="All">جميع الحالات</option>
            <option value="Online">Online</option>
            <option value="Offline">Offline</option>
          </select>
        </div>
      </div>

      {/* Devices Table */}
      <div className="bg-[#111827] border border-white/5 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5 text-gray-400 text-sm">
                <th className="px-4 py-3 text-right">الجهاز</th>
                <th className="px-4 py-3 text-right">IP Address</th>
                <th className="px-4 py-3 text-right">MAC Address</th>
                <th className="px-4 py-3 text-right">النوع</th>
                <th className="px-4 py-3 text-right">الحالة</th>
                <th className="px-4 py-3 text-right">آخر استجابة</th>
                <th className="px-4 py-3 text-right">CPU</th>
                <th className="px-4 py-3 text-right">RAM</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredDevices.map((device) => (
                <tr
                  key={device.id}
                  className="hover:bg-white/5 transition-colors group"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${
                        device.status === 'Online' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
                      }`}>
                        {getDeviceIcon(device.type)}
                      </div>
                      <span className="font-medium">{device.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-300 font-mono text-sm">{device.ip}</td>
                  <td className="px-4 py-3 text-gray-400 font-mono text-sm">{device.macAddress}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 bg-blue-500/10 text-blue-400 rounded text-xs">
                      {device.type}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs ${
                      device.status === 'Online'
                        ? 'bg-green-500/10 text-green-400'
                        : 'bg-red-500/10 text-red-400'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        device.status === 'Online' ? 'bg-green-400 animate-pulse' : 'bg-red-400'
                      }`} />
                      {device.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-400 text-sm">{device.lastResponse}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-[#0a0f1c] rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            device.cpuUsage > 80 ? 'bg-red-500' : device.cpuUsage > 60 ? 'bg-yellow-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${device.cpuUsage}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-400 w-8">{device.cpuUsage}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-[#0a0f1c] rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            device.ramUsage > 80 ? 'bg-red-500' : device.ramUsage > 60 ? 'bg-yellow-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${device.ramUsage}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-400 w-8">{device.ramUsage}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredDevices.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <Monitor size={48} className="mx-auto mb-4 opacity-50" />
            <p>لا توجد أجهزة مطابقة لمعايير البحث</p>
          </div>
        )}
      </div>

      {/* Scan Modal */}
      {showScanModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#111827] border border-white/10 rounded-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">فحص الشبكة</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">نطاق IP للفحص</label>
                <input
                  type="text"
                  value={scanRange}
                  onChange={(e) => setScanRange(e.target.value)}
                  placeholder="مثال: 192.168.1.1 - 192.168.1.254"
                  className="w-full px-4 py-2.5 bg-[#0a0f1c] border border-white/10 rounded-lg focus:outline-none focus:border-cyan-500 text-white font-mono text-sm"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowScanModal(false)}
                  className="flex-1 py-2.5 border border-white/10 rounded-lg hover:bg-white/5 transition-colors"
                >
                  إلغاء
                </button>
                <button
                  onClick={startScan}
                  className="flex-1 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-lg transition-all"
                >
                  بدء الفحص
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
