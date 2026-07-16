import { useState } from 'react';
import { Search, Bell, HelpCircle, MessageSquare, ChevronDown, Sun, Moon, Check, Trash2, Eye, ShieldAlert } from 'lucide-react';
import { UserRole, Notification } from '../types';

interface HeaderProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  placeholderText: string;
  activeRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  darkMode: boolean;
  onThemeChange: (dark: boolean) => void;
  notifications: Notification[];
  onMarkRead: (id: string) => void;
  onClearAll: () => void;
  onLogout: () => void;
  showAlert: (message: string, type?: 'info' | 'success' | 'warning' | 'danger', title?: string) => void;
}

const ROLE_USER_DATA = {
  Admin: {
    name: 'Alex Rivera',
    title: 'Operasyon Yöneticisi',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150'
  },
  Sales: {
    name: 'Sarah Jenkins',
    title: 'Satış Sorumlusu',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150'
  },
  Accounting: {
    name: 'Emma Stone',
    title: 'Finansal Denetçi',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&h=150'
  },
  Warehouse: {
    name: 'Marcus Thorne',
    title: 'Depo Sorumlusu',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150'
  }
};

const ROLE_LABELS = {
  Admin: 'Yönetici',
  Sales: 'Satış',
  Accounting: 'Muhasebe',
  Warehouse: 'Depo'
};

export default function Header({ 
  searchTerm, 
  setSearchTerm, 
  placeholderText,
  activeRole,
  onRoleChange,
  darkMode,
  onThemeChange,
  notifications,
  onMarkRead,
  onClearAll,
  onLogout,
  showAlert
}: HeaderProps) {
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showNotificationDropdown, setShowNotificationDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const roles: UserRole[] = ['Admin', 'Sales', 'Accounting', 'Warehouse'];

  return (
    <header className="fixed top-0 right-0 left-[280px] h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 z-40 shadow-xs transition-colors">
      {/* Dynamic Search Box */}
      <div className="flex items-center flex-1 max-w-xl">
        <div className="relative w-full group text-left">
          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
          <input 
            id="search-input"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={placeholderText}
            className="w-full bg-slate-50 dark:bg-slate-800/40 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 rounded-full pl-11 pr-4 py-2 font-sans text-sm focus:bg-white dark:focus:bg-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900/20 outline-none transition-all"
          />
        </div>
      </div>

      {/* Top Bar Actions */}
      <div className="flex items-center gap-6">
        {/* User Role Switcher Dropdown */}
        <div className="relative">
          <button 
            id="btn-role-switcher"
            onClick={() => setShowRoleDropdown(!showRoleDropdown)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-slate-700 rounded-xl font-sans font-bold text-xs text-slate-700 dark:text-slate-200 transition-all cursor-pointer"
          >
            <span>Rol: {ROLE_LABELS[activeRole]}</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>

          {showRoleDropdown && (
            <>
              <div className="fixed inset-0 z-45" onClick={() => setShowRoleDropdown(false)}></div>
              <div className="absolute right-0 mt-2 w-52 bg-white dark:bg-slate-800 rounded-xl border border-slate-150 dark:border-slate-700 shadow-xl z-50 py-1.5 text-left">
                <p className="px-4 py-1.5 font-sans font-bold text-[9px] uppercase tracking-wider text-slate-400">Çalışma Alanı Rolü Değiştir</p>
                {roles.map(r => (
                  <button
                    key={r}
                    onClick={() => {
                      onRoleChange(r);
                      setShowRoleDropdown(false);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-2 text-left font-sans text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors cursor-pointer ${
                      activeRole === r ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50/30 dark:bg-indigo-900/10' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <span>{ROLE_LABELS[r]}</span>
                    {activeRole === r && <Check className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Theme Toggle */}
        <button 
          onClick={() => onThemeChange(!darkMode)}
          className="p-2 text-slate-500 hover:text-indigo-650 dark:hover:text-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-all cursor-pointer"
          title={darkMode ? "Açık Tema" : "Koyu Tema"}
        >
          {darkMode ? <Sun className="w-4.5 h-4.5 text-amber-500" /> : <Moon className="w-4.5 h-4.5" />}
        </button>

        {/* Feedback Option */}
        <button 
          id="btn-feedback"
          onClick={() => showAlert("Geri bildiriminiz bizim için çok değerli! Düşüncelerinizi orderflow-support@mail.com adresinden paylaşabilirsiniz.", "success", "Geri Bildirim")}
          className="font-sans font-semibold text-xs text-slate-500 hover:text-indigo-650 dark:hover:text-indigo-400 transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Geri Bildirim</span>
        </button>

        {/* Action icons */}
        <div className="flex items-center gap-2">
          {/* Notification Center */}
          <div className="relative text-left">
            <button 
              id="btn-notifications"
              onClick={() => setShowNotificationDropdown(!showNotificationDropdown)}
              className="relative p-2 text-slate-500 hover:text-indigo-650 dark:hover:text-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-all cursor-pointer"
            >
              <Bell className="w-4.5 h-4.5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-600 rounded-full ring-2 ring-white dark:ring-slate-900"></span>
              )}
            </button>

            {showNotificationDropdown && (
              <>
                <div className="fixed inset-0 z-45" onClick={() => setShowNotificationDropdown(false)}></div>
                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-2xl border border-slate-150 dark:border-slate-700 shadow-2xl z-50 flex flex-col max-h-96 overflow-hidden">
                  <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center">
                    <div>
                      <h4 className="font-sans font-bold text-xs text-slate-900 dark:text-white">Bildirimler</h4>
                      <p className="font-sans text-[10px] text-slate-400 font-semibold">{unreadCount} okunmamış bildirim</p>
                    </div>
                    {notifications.length > 0 && (
                      <button 
                        onClick={onClearAll}
                        className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg transition-colors cursor-pointer"
                        title="Tümünü Temizle"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700/50">
                    {notifications.map((n) => {
                      const colors = {
                        success: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400',
                        warning: 'bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400',
                        danger: 'bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400',
                        info: 'bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400'
                      };

                      return (
                        <div 
                          key={n.id} 
                          className={`p-3.5 flex gap-3 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors relative group ${
                            !n.read ? 'bg-indigo-50/10 dark:bg-indigo-950/5' : ''
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${colors[n.type]}`}>
                            <ShieldAlert className="w-4 h-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className={`font-sans text-xs break-words leading-tight ${
                              !n.read ? 'text-slate-900 dark:text-white font-bold' : 'text-slate-600 dark:text-slate-400'
                            }`}>
                              {n.message}
                            </p>
                            <span className="text-[9px] text-slate-400 font-semibold block mt-1">{n.timestamp}</span>
                          </div>
                          {!n.read && (
                            <button 
                              onClick={() => onMarkRead(n.id)}
                              className="absolute top-3.5 right-3 opacity-0 group-hover:opacity-100 text-slate-400 hover:text-indigo-650 transition-opacity p-1 bg-white dark:bg-slate-700 shadow-xs border border-slate-150 rounded-lg cursor-pointer"
                              title="Okundu Olarak İşaretle"
                            >
                              <Check className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      );
                    })}

                    {notifications.length === 0 && (
                      <div className="p-8 text-center text-slate-400 dark:text-slate-500">
                        <p className="font-sans text-xs">Henüz bildirim yok.</p>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Help Panel */}
          <button 
            id="btn-help-panel"
            onClick={() => showAlert("OrderFlow Yardım Merkezine Hoş Geldiniz! \nSekmeler arasında geçiş yapmak için sol menüyü kullanın. \nSatırları anında filtrelemek için arama kutusunu kullanın. \n'Yeni Ekle' butonunu veya işlem butonlarını kullanarak yeni kayıtlar ekleyin.", "info", "Yardım Masası")}
            className="p-2 text-slate-500 hover:text-indigo-655 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-all cursor-pointer"
          >
            <HelpCircle className="w-4.5 h-4.5" />
          </button>
        </div>

        <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-800"></div>

        {/* Dynamic User Profile Card */}
        {(() => {
          const user = ROLE_USER_DATA[activeRole] || ROLE_USER_DATA.Admin;
          return (
            <div className="relative text-left">
              <div 
                id="user-profile-trigger"
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                className="flex items-center gap-3 group cursor-pointer"
              >
                <div className="text-right hidden lg:block">
                  <p className="font-sans font-bold text-xs text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{user.name}</p>
                  <p className="font-sans text-[10px] font-semibold text-slate-400">{user.title}</p>
                </div>
                <div className="relative">
                  <img 
                    id="user-avatar"
                    src={user.avatar}
                    alt={`${user.name} kafa resmi`} 
                    className="w-9 h-9 rounded-full object-cover ring-2 ring-transparent group-hover:ring-indigo-500 transition-all shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full"></span>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-slate-650 transition-colors" />
              </div>

              {showProfileDropdown && (
                <>
                  <div className="fixed inset-0 z-45" onClick={() => setShowProfileDropdown(false)}></div>
                  <div className="absolute right-0 mt-2.5 w-52 bg-white dark:bg-slate-800 rounded-2xl border border-slate-150 dark:border-slate-700 shadow-2xl z-50 py-2 flex flex-col">
                    <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-700/60 mb-1.5">
                      <p className="font-sans font-bold text-xs text-slate-900 dark:text-white leading-tight">{user.name}</p>
                      <p className="font-sans text-[10px] text-slate-400 font-semibold mt-0.5">{user.title}</p>
                    </div>
                    <button
                      onClick={() => {
                        onLogout();
                        setShowProfileDropdown(false);
                      }}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-left font-sans text-xs font-bold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors cursor-pointer"
                    >
                      <svg className="w-4 h-4 shrink-0 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      <span>Çıkış Yap</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          );
        })()}
      </div>
    </header>
  );
}
