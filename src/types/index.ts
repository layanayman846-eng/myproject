export interface Device {
  id: string;
  name: string;
  ip: string;
  macAddress: string;
  type: 'Router' | 'Switch' | 'PC' | 'Server';
  status: 'Online' | 'Offline';
  lastResponse: string;
  cpuUsage: number;
  ramUsage: number;
  x?: number;
  y?: number;
}

export interface Alert {
  id: string;
  type: 'Device Down' | 'High Bandwidth' | 'Suspicious Port Access';
  severity: 'Critical' | 'Warning' | 'Info';
  timestamp: string;
  deviceName: string;
  deviceIp: string;
  message: string;
  port?: number;
}

export interface BandwidthData {
  time: string;
  download: number;
  upload: number;
}

export interface NetworkStats {
  totalDevices: number;
  onlineDevices: number;
  offlineDevices: number;
  activeAlerts: number;
  totalBandwidth: number;
  cpuUsage: number;
  ramUsage: number;
}
