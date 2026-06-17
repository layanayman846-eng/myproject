import type { Device, Alert, BandwidthData, NetworkStats } from '@/types';

export const mockDevices: Device[] = [
  {
    id: '1',
    name: 'Main Router',
    ip: '192.168.1.1',
    macAddress: '00:1A:2B:3C:4D:5E',
    type: 'Router',
    status: 'Online',
    lastResponse: '< 1 ms',
    cpuUsage: 45,
    ramUsage: 62,
  },
  {
    id: '2',
    name: 'Core Switch',
    ip: '192.168.1.2',
    macAddress: '00:1A:2B:3C:4D:5F',
    type: 'Switch',
    status: 'Online',
    lastResponse: '< 1 ms',
    cpuUsage: 30,
    ramUsage: 55,
  },
  {
    id: '3',
    name: 'Server-01 (Web)',
    ip: '192.168.1.10',
    macAddress: '00:1A:2B:3C:4D:60',
    type: 'Server',
    status: 'Online',
    lastResponse: '2 ms',
    cpuUsage: 78,
    ramUsage: 85,
  },
  {
    id: '4',
    name: 'Server-02 (DB)',
    ip: '192.168.1.11',
    macAddress: '00:1A:2B:3C:4D:61',
    type: 'Server',
    status: 'Online',
    lastResponse: '3 ms',
    cpuUsage: 65,
    ramUsage: 72,
  },
  {
    id: '5',
    name: 'PC-Ahmed',
    ip: '192.168.1.50',
    macAddress: '00:1A:2B:3C:4D:62',
    type: 'PC',
    status: 'Online',
    lastResponse: '5 ms',
    cpuUsage: 25,
    ramUsage: 40,
  },
  {
    id: '6',
    name: 'PC-Fatima',
    ip: '192.168.1.51',
    macAddress: '00:1A:2B:3C:4D:63',
    type: 'PC',
    status: 'Offline',
    lastResponse: 'Timeout',
    cpuUsage: 0,
    ramUsage: 0,
  },
  {
    id: '7',
    name: 'PC-Omar',
    ip: '192.168.1.52',
    macAddress: '00:1A:2B:3C:4D:64',
    type: 'PC',
    status: 'Online',
    lastResponse: '4 ms',
    cpuUsage: 35,
    ramUsage: 48,
  },
  {
    id: '8',
    name: 'Access Switch 1',
    ip: '192.168.1.3',
    macAddress: '00:1A:2B:3C:4D:65',
    type: 'Switch',
    status: 'Online',
    lastResponse: '1 ms',
    cpuUsage: 20,
    ramUsage: 35,
  },
  {
    id: '9',
    name: 'Access Switch 2',
    ip: '192.168.1.4',
    macAddress: '00:1A:2B:3C:4D:66',
    type: 'Switch',
    status: 'Offline',
    lastResponse: 'Timeout',
    cpuUsage: 0,
    ramUsage: 0,
  },
  {
    id: '10',
    name: 'Printer-Server',
    ip: '192.168.1.20',
    macAddress: '00:1A:2B:3C:4D:67',
    type: 'Server',
    status: 'Online',
    lastResponse: '8 ms',
    cpuUsage: 15,
    ramUsage: 30,
  },
  {
    id: '11',
    name: 'PC-Layla',
    ip: '192.168.1.53',
    macAddress: '00:1A:2B:3C:4D:68',
    type: 'PC',
    status: 'Online',
    lastResponse: '6 ms',
    cpuUsage: 40,
    ramUsage: 52,
  },
  {
    id: '12',
    name: 'Backup Router',
    ip: '192.168.1.5',
    macAddress: '00:1A:2B:3C:4D:69',
    type: 'Router',
    status: 'Online',
    lastResponse: '2 ms',
    cpuUsage: 25,
    ramUsage: 40,
  },
];

export const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'Device Down',
    severity: 'Critical',
    timestamp: '2026-06-17T10:30:00',
    deviceName: 'PC-Fatima',
    deviceIp: '192.168.1.51',
    message: 'الجهاز غير قابل للوصول - انقطاع الاتصال',
  },
  {
    id: '2',
    type: 'High Bandwidth',
    severity: 'Warning',
    timestamp: '2026-06-17T10:15:00',
    deviceName: 'Server-01 (Web)',
    deviceIp: '192.168.1.10',
    message: 'استهلاك Bandwidth تجاوز 85% - 850 Mbps',
  },
  {
    id: '3',
    type: 'Suspicious Port Access',
    severity: 'Critical',
    timestamp: '2026-06-17T09:45:00',
    deviceName: 'Main Router',
    deviceIp: '192.168.1.1',
    message: 'محاولة وصول غير مصرح بها على البورت 22 (SSH)',
    port: 22,
  },
  {
    id: '4',
    type: 'Device Down',
    severity: 'Critical',
    timestamp: '2026-06-17T09:30:00',
    deviceName: 'Access Switch 2',
    deviceIp: '192.168.1.4',
    message: 'الجهاز غير قابل للوصول - انقطاع الاتصال',
  },
  {
    id: '5',
    type: 'High Bandwidth',
    severity: 'Warning',
    timestamp: '2026-06-17T09:00:00',
    deviceName: 'PC-Ahmed',
    deviceIp: '192.168.1.50',
    message: 'استهلاك Bandwidth مرتفع - 450 Mbps',
  },
  {
    id: '6',
    type: 'Suspicious Port Access',
    severity: 'Warning',
    timestamp: '2026-06-17T08:30:00',
    deviceName: 'Server-02 (DB)',
    deviceIp: '192.168.1.11',
    message: 'محاولات متكررة على البورت 3389 (RDP)',
    port: 3389,
  },
  {
    id: '7',
    type: 'High Bandwidth',
    severity: 'Info',
    timestamp: '2026-06-17T08:00:00',
    deviceName: 'Core Switch',
    deviceIp: '192.168.1.2',
    message: 'استهلاك Bandwidth طبيعي - 200 Mbps',
  },
  {
    id: '8',
    type: 'Suspicious Port Access',
    severity: 'Critical',
    timestamp: '2026-06-17T07:45:00',
    deviceName: 'Main Router',
    deviceIp: '192.168.1.1',
    message: 'محاولة مسح للبورتات (Port Scan) مكتشفة',
    port: 0,
  },
];

export const generateBandwidthData = (): BandwidthData[] => {
  const data: BandwidthData[] = [];
  const now = new Date();
  for (let i = 23; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000);
    const hour = time.getHours().toString().padStart(2, '0') + ':00';
    data.push({
      time: hour,
      download: Math.floor(Math.random() * 500) + 100,
      upload: Math.floor(Math.random() * 300) + 50,
    });
  }
  return data;
};

export const generateInitialStats = (): NetworkStats => ({
  totalDevices: mockDevices.length,
  onlineDevices: mockDevices.filter((d) => d.status === 'Online').length,
  offlineDevices: mockDevices.filter((d) => d.status === 'Offline').length,
  activeAlerts: mockAlerts.filter((a) => a.severity === 'Critical').length,
  totalBandwidth: 1250,
  cpuUsage: 45,
  ramUsage: 58,
});

export const generateRandomAlert = (): Alert => {
  const types: Alert['type'][] = ['Device Down', 'High Bandwidth', 'Suspicious Port Access'];
  const severities: Alert['severity'][] = ['Critical', 'Warning', 'Info'];
  const devices = mockDevices.filter((d) => d.status === 'Online');
  const randomDevice = devices[Math.floor(Math.random() * devices.length)];
  const type = types[Math.floor(Math.random() * types.length)];

  const messages: Record<Alert['type'], string> = {
    'Device Down': `الجهاز ${randomDevice.name} غير قابل للوصول`,
    'High Bandwidth': `استهلاك Bandwidth مرتفع على ${randomDevice.name}`,
    'Suspicious Port Access': `محاولة وصول مشبوهة على ${randomDevice.name}`,
  };

  return {
    id: Date.now().toString(),
    type,
    severity: severities[Math.floor(Math.random() * severities.length)],
    timestamp: new Date().toISOString(),
    deviceName: randomDevice.name,
    deviceIp: randomDevice.ip,
    message: messages[type],
    port: type === 'Suspicious Port Access' ? [22, 80, 443, 3389][Math.floor(Math.random() * 4)] : undefined,
  };
};
