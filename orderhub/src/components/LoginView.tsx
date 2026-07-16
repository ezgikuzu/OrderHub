import React, { useState } from 'react';
import { Compass, Eye, EyeOff, Lock, ArrowLeft, Loader2, AlertCircle } from 'lucide-react';
import { UserRole } from '../types';

export interface LoginUser {
  role: UserRole;
  name: string;
  title: string;
  avatar: string;
  email: string;
}

export const LOGIN_USERS: LoginUser[] = [
  {
    role: 'Admin',
    name: 'Alex Rivera',
    title: 'Operasyon Yöneticisi',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150',
    email: 'alex.rivera@orderflow.io'
  },
  {
    role: 'Sales',
    name: 'Sarah Jenkins',
    title: 'Satış Sorumlusu',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150',
    email: 's.jenkins@apexdynamics.com'
  },
  {
    role: 'Accounting',
    name: 'Emma Stone',
    title: 'Finansal Denetçi',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&h=150',
    email: 'emma.stone@orderflow.io'
  },
  {
    role: 'Warehouse',
    name: 'Marcus Thorne',
    title: 'Depo Sorumlusu',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150',
    email: 'm.thorne@global-log.io'
  }
];

interface LoginViewProps {
  onLogin: (role: UserRole) => void;
  preSelectedRole?: UserRole | null;
  darkMode: boolean;
  onThemeChange: (dark: boolean) => void;
}

export default function LoginView({ onLogin, preSelectedRole = null, darkMode, onThemeChange }: LoginViewProps) {
  const [selectedUser, setSelectedUser] = useState<LoginUser | null>(
    preSelectedRole ? (LOGIN_USERS.find(u => u.role === preSelectedRole) || null) : null
  );
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState(false);

  const handleUserSelect = (user: LoginUser) => {
    setSelectedUser(user);
    setPassword('');
    setError(null);
  };

  const handleBack = () => {
    setSelectedUser(null);
    setPassword('');
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) return;

    setIsLoading(true);
    setError(null);

    // Simulate database lookup for premium feel
    setTimeout(() => {
      const expectedPassword = selectedUser.role.toLowerCase();
      if (password === expectedPassword) {
        setIsLoading(false);
        onLogin(selectedUser.role);
      } else {
        setIsLoading(false);
        setError('Hatalı şifre. Lütfen tekrar deneyin.');
        setIsShaking(true);
        setTimeout(() => setIsShaking(false), 500);
      }
    }, 800);
  };

  return (
    <div className={`min-h-screen w-full flex font-sans ${darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      
      {/* Left side: Premium Brand Visual Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-radial from-indigo-900 via-slate-950 to-black p-16 flex-col justify-between select-none">
        
        {/* Glow Spheres */}
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-fuchsia-500/10 blur-[120px] pointer-events-none"></div>

        {/* Logo and Branding Header */}
        <div className="flex items-center gap-3 relative z-10 text-left">
          <div className="w-11 h-11 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
            <Compass className="w-6 h-6 animate-spin-slow" />
          </div>
          <div>
            <h1 className="font-bold text-2xl tracking-tight text-white leading-tight">OrderFlow</h1>
            <p className="font-medium text-xs text-indigo-400">Kurumsal Operasyonlar</p>
          </div>
        </div>

        {/* Hero Section */}
        <div className="relative z-10 space-y-6 max-w-lg my-auto text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-300 font-semibold text-xs tracking-wide uppercase">
            <span>🚀 Versiyon 2.4 Aktif</span>
          </div>
          <h2 className="text-4xl xl:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
            Akıllı Ekipler için Birleşik Çalışma Alanı
          </h2>
          <p className="text-slate-400 leading-relaxed font-medium">
            Müşterileri, faturaları, teklifleri, sipariş akışlarını ve lojistik takiplerini gerçek zamanlı olarak sorunsuzca yönetin. Yüksek verimli ekipler için güvenli rol tabanlı çalışma alanları.
          </p>

          <div className="pt-6 grid grid-cols-2 gap-6 border-t border-slate-800">
            <div>
              <p className="text-3xl font-extrabold text-white">99.98%</p>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mt-1">SLA Çalışma Süresi Garantisi</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-indigo-400">4.9/5</p>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mt-1">Kullanıcı Memnuniyeti Oranı</p>
            </div>
          </div>
        </div>

        {/* Footer Credit */}
        <div className="relative z-10 text-xs text-slate-500 font-medium text-left">
          © 2026 OrderFlow Inc. Tüm hakları saklıdır. Güvenli erişim portalı.
        </div>
      </div>

      {/* Right side: Login Panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 md:p-16 relative">
        
        {/* Mobile/Tablet Logo Header */}
        <div className="lg:hidden absolute top-8 left-8 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
            <Compass className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg text-slate-900 dark:text-white tracking-tight">OrderFlow</span>
        </div>

        {/* Theme Switcher in Corner */}
        <button
          onClick={() => onThemeChange(!darkMode)}
          className="absolute top-8 right-8 p-2.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-indigo-650 dark:hover:text-indigo-400 transition-all cursor-pointer shadow-xs"
        >
          {darkMode ? (
            <svg className="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>

        {/* Form Container */}
        <div className={`w-full max-w-md space-y-8 transition-all duration-300 text-left ${isShaking ? 'animate-shake' : ''}`}>
          
          {/* Form Header */}
          <div className="space-y-2.5">
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {!selectedUser ? 'Çalışma Alanınızı Seçin' : 'Tekrar hoş geldiniz'}
            </h3>
            <p className="text-sm font-semibold text-slate-400 dark:text-slate-500">
              {!selectedUser 
                ? 'Devam etmek ve kimliğinizi doğrulamak için bir profil seçin' 
                : `Lütfen ${selectedUser.name} için güvenlik parolasını girin`}
            </p>
          </div>

          {!selectedUser ? (
            /* Mode 1: Role Selection Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {LOGIN_USERS.map((user) => (
                <button
                  key={user.role}
                  onClick={() => handleUserSelect(user)}
                  className="group p-5 bg-white dark:bg-slate-900/60 hover:bg-indigo-50/20 dark:hover:bg-indigo-950/15 border border-slate-200 dark:border-slate-800 hover:border-indigo-500/40 dark:hover:border-indigo-400/40 rounded-2xl text-left transition-all duration-200 cursor-pointer shadow-xs hover:shadow-md hover:scale-[1.02] flex flex-col justify-between h-40"
                >
                  <div className="flex items-center justify-between w-full">
                    <img 
                      src={user.avatar} 
                      alt={user.name} 
                      className="w-12 h-12 rounded-xl object-cover ring-2 ring-slate-100 dark:ring-slate-800 group-hover:ring-indigo-500/30 transition-all"
                      referrerPolicy="no-referrer"
                    />
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                      user.role === 'Admin' ? 'bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400' :
                      user.role === 'Sales' ? 'bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400' :
                      user.role === 'Accounting' ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400' :
                      'bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400'
                    }`}>
                      {user.role === 'Admin' ? 'YÖNETİCİ' : user.role === 'Sales' ? 'SATIŞ' : user.role === 'Accounting' ? 'MUHASEBE' : 'DEPO'}
                    </span>
                  </div>
                  <div>
                    <p className="font-bold text-sm text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {user.name}
                    </p>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">
                      {user.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            /* Mode 2: Password Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Selected User Header Card */}
              <div className="flex items-center gap-4 p-4 bg-slate-100/60 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-800/80 rounded-2xl relative">
                <button
                  type="button"
                  onClick={handleBack}
                  className="absolute -top-2 -left-2 p-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-650 dark:hover:text-slate-200 hover:shadow-sm transition-all cursor-pointer"
                  title="Switch user"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
                <img 
                  src={selectedUser.avatar} 
                  alt={selectedUser.name} 
                  className="w-12 h-12 rounded-xl object-cover ring-2 ring-indigo-500/20"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-slate-800 dark:text-slate-200">{selectedUser.name}</span>
                    <span className="text-[9px] font-bold px-1.5 py-0.5 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 rounded-md uppercase tracking-wider">
                      {selectedUser.role === 'Admin' ? 'YÖNETİCİ' : selectedUser.role === 'Sales' ? 'SATIŞ' : selectedUser.role === 'Accounting' ? 'MUHASEBE' : 'DEPO'}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 font-semibold block">{selectedUser.title}</span>
                </div>
              </div>

              {/* Password Input Group */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Şifre
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Güvenlik anahtarını girin..."
                    required
                    disabled={isLoading}
                    autoFocus
                    className={`w-full bg-white dark:bg-slate-900 border ${
                      error ? 'border-rose-500 dark:border-rose-500' : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500'
                    } rounded-xl pl-11 pr-11 py-3 text-sm outline-none shadow-xs focus:ring-2 ${
                      error ? 'focus:ring-rose-100 dark:focus:ring-rose-950/20' : 'focus:ring-indigo-100 dark:focus:ring-indigo-950/20'
                    } dark:text-slate-100 transition-all font-sans`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-650 dark:hover:text-slate-200 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Error Callout */}
              {error && (
                <div className="flex items-center gap-2 p-3 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-950/30 rounded-xl text-rose-600 dark:text-rose-400 text-xs font-semibold">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Password Hint Card */}
              <div className="p-3.5 bg-indigo-50/40 dark:bg-indigo-950/10 border border-indigo-100/40 dark:border-indigo-950/10 rounded-xl text-[11px] font-semibold text-indigo-650 dark:text-indigo-400/95 leading-normal flex items-start gap-2.5">
                <span className="text-base shrink-0 select-none">💡</span>
                <span>
                  <strong>İpucu:</strong> Güvenlik şifresi ilgili rolün İngilizce adının küçük harflerle yazılmış halidir (örn. <code>admin</code>, <code>sales</code>, <code>accounting</code> veya <code>warehouse</code>).
                </span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold text-sm transition-all duration-200 active:scale-[0.98] shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Çalışma Alanı Doğrulanıyor...</span>
                  </>
                ) : (
                  <span>Çalışma Alanına Gir</span>
                )}
              </button>
            </form>
          )}

        </div>
      </div>
      
      {/* Styles injected dynamically for helper classes */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-6px); }
          40%, 80% { transform: translateX(6px); }
        }
        .animate-shake {
          animation: shake 0.4s ease-in-out;
        }
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

    </div>
  );
}
