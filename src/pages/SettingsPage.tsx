import { useState } from 'react';
import { Settings, User, Shield, Clock, Save, Bell } from 'lucide-react';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<'account' | 'security' | 'notifications' | 'scanning'>('account');
  const [saved, setSaved] = useState(false);

  // Account settings
  const [username, setUsername] = useState('admin');
  const [email, setEmail] = useState('admin@network.local');
  const [fullName, setFullName] = useState('المسؤول');

  // Security settings
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Notification settings
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [pushAlerts, setPushAlerts] = useState(true);
  const [criticalOnly, setCriticalOnly] = useState(false);

  // Scanning settings
  const [scanInterval, setScanInterval] = useState('5');
  const [autoScan, setAutoScan] = useState(true);
  const [timeoutThreshold, setTimeoutThreshold] = useState('3');

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const tabs = [
    { id: 'account' as const, label: 'الحساب', icon: User },
    { id: 'security' as const, label: 'الأمان', icon: Shield },
    { id: 'notifications' as const, label: 'التنبيهات', icon: Bell },
    { id: 'scanning' as const, label: 'الفحص', icon: Clock },
  ];

  return (
    <div className="space-y-6" dir="rtl">
      {/* Page Header */}
      <div className="flex items-center gap-3">
        <Settings className="text-cyan-400" size={24} />
        <h1 className="text-2xl font-bold">الإعدادات</h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Tabs */}
        <div className="lg:w-64">
          <div className="bg-[#111827] border border-white/5 rounded-xl p-2 space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/20 text-cyan-400'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <tab.icon size={18} />
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="bg-[#111827] border border-white/5 rounded-xl p-6">
            {/* Account Settings */}
            {activeTab === 'account' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold mb-4">إعدادات الحساب</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">الاسم الكامل</label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-4 py-2.5 bg-[#0a0f1c] border border-white/10 rounded-lg focus:outline-none focus:border-cyan-500 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">اسم المستخدم</label>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full px-4 py-2.5 bg-[#0a0f1c] border border-white/10 rounded-lg focus:outline-none focus:border-cyan-500 text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">البريد الإلكتروني</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 bg-[#0a0f1c] border border-white/10 rounded-lg focus:outline-none focus:border-cyan-500 text-white font-mono"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Security Settings */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold mb-4">إعدادات الأمان</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">كلمة المرور الحالية</label>
                    <input
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-4 py-2.5 bg-[#0a0f1c] border border-white/10 rounded-lg focus:outline-none focus:border-cyan-500 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">كلمة المرور الجديدة</label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-4 py-2.5 bg-[#0a0f1c] border border-white/10 rounded-lg focus:outline-none focus:border-cyan-500 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">تأكيد كلمة المرور</label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-4 py-2.5 bg-[#0a0f1c] border border-white/10 rounded-lg focus:outline-none focus:border-cyan-500 text-white"
                    />
                  </div>
                  {newPassword && confirmPassword && newPassword !== confirmPassword && (
                    <p className="text-red-400 text-sm">كلمات المرور غير متطابقة</p>
                  )}
                </div>
              </div>
            )}

            {/* Notification Settings */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold mb-4">إعدادات التنبيهات</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-[#0a0f1c] rounded-lg">
                    <div>
                      <p className="font-medium">تنبيهات البريد الإلكتروني</p>
                      <p className="text-sm text-gray-400">استلام تنبيهات عبر البريد الإلكتروني</p>
                    </div>
                    <button
                      onClick={() => setEmailAlerts(!emailAlerts)}
                      className={`w-12 h-6 rounded-full transition-colors relative ${
                        emailAlerts ? 'bg-cyan-500' : 'bg-gray-600'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${
                          emailAlerts ? 'translate-x-6' : 'translate-x-0.5'
                        }`}
                      />
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-[#0a0f1c] rounded-lg">
                    <div>
                      <p className="font-medium">تنبيهات Push</p>
                      <p className="text-sm text-gray-400">إشعارات فورية في المتصفح</p>
                    </div>
                    <button
                      onClick={() => setPushAlerts(!pushAlerts)}
                      className={`w-12 h-6 rounded-full transition-colors relative ${
                        pushAlerts ? 'bg-cyan-500' : 'bg-gray-600'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${
                          pushAlerts ? 'translate-x-6' : 'translate-x-0.5'
                        }`}
                      />
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-[#0a0f1c] rounded-lg">
                    <div>
                      <p className="font-medium">Critical فقط</p>
                      <p className="text-sm text-gray-400">إظهار تنبيهات Critical فقط</p>
                    </div>
                    <button
                      onClick={() => setCriticalOnly(!criticalOnly)}
                      className={`w-12 h-6 rounded-full transition-colors relative ${
                        criticalOnly ? 'bg-cyan-500' : 'bg-gray-600'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${
                          criticalOnly ? 'translate-x-6' : 'translate-x-0.5'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Scanning Settings */}
            {activeTab === 'scanning' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold mb-4">إعدادات الفحص</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-[#0a0f1c] rounded-lg">
                    <div>
                      <p className="font-medium">الفحص التلقائي</p>
                      <p className="text-sm text-gray-400">تشغيل فحص دوري تلقائي للشبكة</p>
                    </div>
                    <button
                      onClick={() => setAutoScan(!autoScan)}
                      className={`w-12 h-6 rounded-full transition-colors relative ${
                        autoScan ? 'bg-cyan-500' : 'bg-gray-600'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${
                          autoScan ? 'translate-x-6' : 'translate-x-0.5'
                        }`}
                      />
                    </button>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">
                      فترة الفحص (دقائق)
                    </label>
                    <select
                      value={scanInterval}
                      onChange={(e) => setScanInterval(e.target.value)}
                      className="w-full px-4 py-2.5 bg-[#0a0f1c] border border-white/10 rounded-lg focus:outline-none focus:border-cyan-500 text-white"
                    >
                      <option value="1">1 دقيقة</option>
                      <option value="5">5 دقائق</option>
                      <option value="10">10 دقائق</option>
                      <option value="15">15 دقيقة</option>
                      <option value="30">30 دقيقة</option>
                      <option value="60">ساعة</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">
                      عتبة المهلة (Timeout) - ثواني
                    </label>
                    <select
                      value={timeoutThreshold}
                      onChange={(e) => setTimeoutThreshold(e.target.value)}
                      className="w-full px-4 py-2.5 bg-[#0a0f1c] border border-white/10 rounded-lg focus:outline-none focus:border-cyan-500 text-white"
                    >
                      <option value="1">1 ثانية</option>
                      <option value="3">3 ثواني</option>
                      <option value="5">5 ثواني</option>
                      <option value="10">10 ثواني</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Save Button */}
            <div className="mt-8 pt-6 border-t border-white/5 flex justify-end">
              <button
                onClick={handleSave}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-lg transition-all ${
                  saved
                    ? 'bg-green-500 text-white'
                    : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white'
                }`}
              >
                <Save size={18} />
                {saved ? 'تم الحفظ!' : 'حفظ الإعدادات'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
