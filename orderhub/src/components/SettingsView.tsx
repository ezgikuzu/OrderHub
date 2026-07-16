import React, { useState, useEffect } from 'react';
import { Settings, Shield, Bell, Save, CheckCircle } from 'lucide-react';
import { UserRole } from '../types';

interface SettingsViewProps {
  activeRole: UserRole;
  showAlert: (message: string, type?: 'info' | 'success' | 'warning' | 'danger', title?: string) => void;
}

interface SystemSettings {
  companyName: string;
  defaultCurrency: string;
  defaultTaxRate: number;
  timezone: string;
  defaultCarrier: string;
  emailAlerts: boolean;
  smsAlerts: boolean;
  twoFactor: boolean;
}

export default function SettingsView({ activeRole, showAlert }: SettingsViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<'general' | 'roles' | 'notifications'>('general');
  const [settings, setSettings] = useState<SystemSettings>({
    companyName: 'OrderFlow A.Ş.',
    defaultCurrency: 'USD',
    defaultTaxRate: 20,
    timezone: 'Europe/Istanbul',
    defaultCarrier: 'FedEx',
    emailAlerts: true,
    smsAlerts: false,
    twoFactor: false
  });

  // Load from localStorage if present
  useEffect(() => {
    const saved = localStorage.getItem('orderflow_system_settings');
    if (saved) {
      try {
        setSettings(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse settings', e);
      }
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('orderflow_system_settings', JSON.stringify(settings));
    showAlert("Sistem ayarları başarıyla güncellendi!", "success", "Ayarlar Kaydedildi");
  };

  const rolePrivileges = [
    { role: 'Admin', label: 'Yönetici', user: 'Alex Rivera', email: 'alex@orderflow.com', access: 'Tüm Arayüzler (Tam Yetki)', status: 'Aktif' },
    { role: 'Sales', label: 'Satış Temsilcisi', user: 'Sarah Jenkins', email: 'sarah@orderflow.com', access: 'Kontrol Paneli, Müşteriler, Teklifler, Siparişler, Takvim', status: 'Aktif' },
    { role: 'Accounting', label: 'Muhasebe Sorumlusu', user: 'Emma Stone', email: 'emma@orderflow.com', access: 'Kontrol Paneli, Müşteriler, Siparişler, Ödemeler, Takvim, Raporlar', status: 'Aktif' },
    { role: 'Warehouse', label: 'Depo Sorumlusu', user: 'Marcus Thorne', email: 'marcus@orderflow.com', access: 'Kontrol Paneli, Siparişler, Teslimatlar', status: 'Aktif' }
  ];

  return (
    <div className="space-y-6 text-slate-800 dark:text-slate-100 text-left">
      {/* Page Header */}
      <div>
        <h2 className="font-sans font-bold text-2xl text-slate-900 dark:text-white leading-tight">Sistem Ayarları</h2>
        <p className="font-sans text-sm text-slate-500">Uygulama genel parametrelerini, rol yetkilerini ve güvenlik politikalarını yapılandırın.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col md:flex-row min-h-[500px]">
        {/* Left Side Settings Navigation */}
        <div className="w-full md:w-[240px] bg-slate-50/50 dark:bg-slate-850/40 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 p-4 space-y-1">
          <button
            onClick={() => setActiveSubTab('general')}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl font-sans font-bold text-xs transition-all cursor-pointer ${
              activeSubTab === 'general'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/40'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Genel Ayarlar</span>
          </button>
          <button
            onClick={() => setActiveSubTab('roles')}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl font-sans font-bold text-xs transition-all cursor-pointer ${
              activeSubTab === 'roles'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/40'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>Kullanıcı Yetkileri</span>
          </button>
          <button
            onClick={() => setActiveSubTab('notifications')}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl font-sans font-bold text-xs transition-all cursor-pointer ${
              activeSubTab === 'notifications'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/40'
            }`}
          >
            <Bell className="w-4 h-4" />
            <span>Bildirim Tercihleri</span>
          </button>
        </div>

        {/* Right Side Settings View Panels */}
        <div className="flex-1 p-6 md:p-8">
          {activeSubTab === 'general' && (
            <form onSubmit={handleSave} className="space-y-6 max-w-xl">
              <div>
                <h3 className="font-sans font-bold text-base text-slate-900 dark:text-white mb-1">Genel Sistem Parametreleri</h3>
                <p className="font-sans text-xs text-slate-550 dark:text-slate-400">Şirket profili ve bölgesel ayarları buradan güncelleyebilirsiniz.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block font-sans font-bold text-[10px] text-slate-400 uppercase tracking-wider">Şirket Unvanı</label>
                  <input
                    type="text"
                    required
                    value={settings.companyName}
                    onChange={(e) => setSettings({ ...settings, companyName: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 pl-3.5 pr-3.5 py-2 rounded-lg text-xs outline-none focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block font-sans font-bold text-[10px] text-slate-400 uppercase tracking-wider">Default Para Birimi</label>
                  <select
                    value={settings.defaultCurrency}
                    onChange={(e) => setSettings({ ...settings, defaultCurrency: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 pl-3 py-2 rounded-lg text-xs outline-none focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900"
                  >
                    <option value="USD">USD ($)</option>
                    <option value="TRY">TRY (₺)</option>
                    <option value="EUR">EUR (€)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block font-sans font-bold text-[10px] text-slate-400 uppercase tracking-wider">Varsayılan KDV Oranı (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    required
                    value={settings.defaultTaxRate}
                    onChange={(e) => setSettings({ ...settings, defaultTaxRate: parseInt(e.target.value) || 0 })}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 pl-3.5 pr-3.5 py-2 rounded-lg text-xs outline-none focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block font-sans font-bold text-[10px] text-slate-400 uppercase tracking-wider">Varsayılan Kargo Firması</label>
                  <select
                    value={settings.defaultCarrier}
                    onChange={(e) => setSettings({ ...settings, defaultCarrier: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 pl-3 py-2 rounded-lg text-xs outline-none focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900"
                  >
                    <option value="FedEx">FedEx</option>
                    <option value="UPS">UPS</option>
                    <option value="DHL">DHL</option>
                  </select>
                </div>

                <div className="space-y-1.5 md:col-span-2">
                  <label className="block font-sans font-bold text-[10px] text-slate-400 uppercase tracking-wider">Saat Dilimi</label>
                  <select
                    value={settings.timezone}
                    onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 pl-3 py-2 rounded-lg text-xs outline-none focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900"
                  >
                    <option value="Europe/Istanbul">Europe/Istanbul (GMT+3)</option>
                    <option value="UTC">UTC (GMT+0)</option>
                    <option value="America/New_York">America/New_York (EST)</option>
                  </select>
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-sans font-semibold text-xs transition-all cursor-pointer shadow-sm shadow-indigo-100 dark:shadow-none"
                >
                  <Save className="w-4 h-4" />
                  <span>Ayarları Kaydet</span>
                </button>
              </div>
            </form>
          )}

          {activeSubTab === 'roles' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-sans font-bold text-base text-slate-900 dark:text-white mb-1">Kullanıcı Rolleri ve Modül Erişim İzinleri</h3>
                <p className="font-sans text-xs text-slate-550 dark:text-slate-400">Sistem içindeki rollerin erişim izinlerini ve yetki haritalarını inceleyin.</p>
              </div>

              <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden bg-white dark:bg-slate-900">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50/50 dark:bg-slate-850/50 border-b border-slate-150 dark:border-slate-800 text-slate-450 font-sans font-bold uppercase tracking-wider">
                      <th className="px-5 py-3">Rol / Başlık</th>
                      <th className="px-5 py-3">Kullanıcı</th>
                      <th className="px-5 py-3">E-posta</th>
                      <th className="px-5 py-3">Erişim İzinleri</th>
                      <th className="px-5 py-3">Durum</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-sans">
                    {rolePrivileges.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/40 dark:hover:bg-slate-800/10 transition-colors">
                        <td className="px-5 py-3.5 font-bold text-slate-900 dark:text-white">{item.label}</td>
                        <td className="px-5 py-3.5 font-medium text-slate-700 dark:text-slate-300">{item.user}</td>
                        <td className="px-5 py-3.5 font-mono text-[10px] text-slate-550 dark:text-slate-400">{item.email}</td>
                        <td className="px-5 py-3.5 font-medium text-indigo-650 dark:text-indigo-400 max-w-[200px] truncate" title={item.access}>{item.access}</td>
                        <td className="px-5 py-3.5">
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-450">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeSubTab === 'notifications' && (
            <div className="space-y-6 max-w-xl">
              <div>
                <h3 className="font-sans font-bold text-base text-slate-900 dark:text-white mb-1">Bildirim Tercihleri</h3>
                <p className="font-sans text-xs text-slate-550 dark:text-slate-400">Olay bildirimleri ve güvenlik uyarılarının gönderim yollarını özelleştirin.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-2xl">
                  <div className="space-y-0.5">
                    <p className="font-sans font-bold text-xs text-slate-800 dark:text-slate-200">E-posta Bildirimleri</p>
                    <p className="font-sans text-[10px] text-slate-450">Yeni teklif, sipariş veya ödeme işlemlerinde e-posta raporu gönder.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={settings.emailAlerts}
                      onChange={(e) => setSettings({ ...settings, emailAlerts: e.target.checked })}
                      className="sr-only peer" 
                    />
                    <div className="w-9 h-5 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-2xl">
                  <div className="space-y-0.5">
                    <p className="font-sans font-bold text-xs text-slate-800 dark:text-slate-200">SMS / Telefon Bildirimleri</p>
                    <p className="font-sans text-[10px] text-slate-450">Kritik geciken faturalar veya acil sipariş teslimatlarında SMS gönder.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={settings.smsAlerts}
                      onChange={(e) => setSettings({ ...settings, smsAlerts: e.target.checked })}
                      className="sr-only peer" 
                    />
                    <div className="w-9 h-5 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-2xl">
                  <div className="space-y-0.5">
                    <p className="font-sans font-bold text-xs text-slate-800 dark:text-slate-200">Çift Faktörlü Doğrulama (2FA)</p>
                    <p className="font-sans text-[10px] text-slate-450">Hesaba girişte şifreye ek olarak tek seferlik doğrulama kodu iste.</p>
                  </div>
                  <label className="relative inline-flex inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={settings.twoFactor}
                      onChange={(e) => setSettings({ ...settings, twoFactor: e.target.checked })}
                      className="sr-only peer" 
                    />
                    <div className="w-9 h-5 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                  </label>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => {
                    localStorage.setItem('orderflow_system_settings', JSON.stringify(settings));
                    showAlert("Bildirim tercihleri başarıyla kaydedildi!", "success", "Tercihler Güncellendi");
                  }}
                  className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-sans font-semibold text-xs transition-all cursor-pointer shadow-sm shadow-indigo-100 dark:shadow-none"
                >
                  <Save className="w-4 h-4" />
                  <span>Tercihleri Kaydet</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
