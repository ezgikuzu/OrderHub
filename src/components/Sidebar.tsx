import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  ShoppingCart, 
  CreditCard, 
  Truck, 
  Settings, 
  HelpCircle,
  Plus,
  Compass,
  Calendar,
  FileBarChart2,
  ClipboardList
} from 'lucide-react';
import { UserRole } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onCreateNewClick: () => void;
  activeRole: UserRole;
  showAlert: (message: string, type?: 'info' | 'success' | 'warning' | 'danger', title?: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab, onCreateNewClick, activeRole, showAlert }: SidebarProps) {
  // Define all possible nav items
  const allNavItems = [
    { id: 'dashboard', label: 'Kontrol Paneli', icon: LayoutDashboard },
    { id: 'customers', label: 'Müşteriler', icon: Users },
    { id: 'quotations', label: 'Teklifler', icon: FileText },
    { id: 'orders', label: 'Siparişler', icon: ShoppingCart },
    { id: 'payments', label: 'Ödemeler', icon: CreditCard },
    { id: 'deliveries', label: 'Teslimatlar', icon: Truck },
    { id: 'calendar', label: 'Takvim', icon: Calendar },
    { id: 'reports', label: 'Raporlar', icon: FileBarChart2 },
    { id: 'activity_logs', label: 'Etkinlik Günlüğü', icon: ClipboardList }
  ];

  // Dynamic filter depending on active role permissions
  const navItems = allNavItems.filter(item => {
    if (activeRole === 'Sales') {
      return ['dashboard', 'customers', 'quotations', 'orders', 'calendar'].includes(item.id);
    }
    if (activeRole === 'Accounting') {
      return ['dashboard', 'customers', 'payments', 'orders', 'calendar', 'reports'].includes(item.id);
    }
    if (activeRole === 'Warehouse') {
      return ['dashboard', 'orders', 'deliveries'].includes(item.id);
    }
    // Admin has access to all
    return true;
  });

  return (
    <aside id="sidebar" className="fixed left-0 top-0 h-screen w-[280px] bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col py-8 px-4 z-50 shadow-xs">
      {/* Brand Logo & Name */}
      <div className="flex items-center gap-3 px-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-200 dark:shadow-none">
          <Compass className="w-5 h-5 animate-pulse" />
        </div>
        <div className="text-left">
          <h1 className="font-sans font-bold text-xl tracking-tight text-slate-900 dark:text-white leading-tight">OrderFlow</h1>
          <p className="font-sans font-medium text-xs text-slate-400">İş Yönetimi</p>
        </div>
      </div>

      {/* Primary Call to Action Button */}
      {activeRole !== 'Warehouse' && (
        <button 
          id="btn-create-new"
          onClick={onCreateNewClick}
          className="mb-6 w-full flex items-center justify-center gap-2 py-3 px-4 bg-indigo-600 text-white rounded-xl font-sans font-semibold text-sm hover:bg-indigo-700 active:scale-[0.98] transition-all cursor-pointer shadow-sm shadow-indigo-100 dark:shadow-none"
        >
          <Plus className="w-4 h-4" />
          <span>Yeni Ekle</span>
        </button>
      )}

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1 overflow-y-auto scrollbar-hide">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              id={`nav-${item.id}`}
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-sans font-medium text-sm transition-all duration-200 cursor-pointer ${
                isActive 
                  ? 'text-indigo-600 dark:text-indigo-400 font-semibold border-r-4 border-indigo-600 dark:border-indigo-400 bg-slate-50 dark:bg-slate-800/40' 
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/20'
              }`}
            >
              <IconComponent className={`w-4 h-4 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer Support/Settings links */}
      <div className="mt-auto border-t border-slate-100 dark:border-slate-800 pt-6 space-y-1">
        <button
          id="nav-settings"
          onClick={() => setActiveTab('settings')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-sans font-medium text-sm transition-all duration-200 cursor-pointer ${
            activeTab === 'settings' 
              ? 'text-indigo-600 dark:text-indigo-400 font-semibold border-r-4 border-indigo-600 dark:border-indigo-400 bg-slate-50 dark:bg-slate-800/40' 
              : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/20'
          }`}
        >
          <Settings className={`w-4 h-4 ${activeTab === 'settings' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`} />
          <span>Ayarlar</span>
        </button>
        <button
          id="nav-support"
          onClick={() => setActiveTab('support')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-sans font-medium text-sm transition-all duration-200 cursor-pointer ${
            activeTab === 'support' 
              ? 'text-indigo-600 dark:text-indigo-400 font-semibold border-r-4 border-indigo-600 dark:border-indigo-400 bg-slate-50 dark:bg-slate-800/40' 
              : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/20'
          }`}
        >
          <HelpCircle className={`w-4 h-4 ${activeTab === 'support' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`} />
          <span>Destek</span>
        </button>
      </div>
    </aside>
  );
}
