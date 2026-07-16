import { useState } from 'react';
import { ClipboardList, Search, User, Calendar } from 'lucide-react';
import { ActivityLog } from '../types';

interface ActivityLogViewProps {
  activities: ActivityLog[];
}

const CATEGORY_LABELS = {
  Customer: 'Müşteri',
  Quotation: 'Teklif',
  Order: 'Sipariş',
  Payment: 'Ödeme',
  Shipment: 'Sevkiyat'
};

const ROLE_LABELS = {
  Admin: 'Yönetici',
  Sales: 'Satış',
  Accounting: 'Muhasebe',
  Warehouse: 'Depo'
};

export default function ActivityLogView({ activities }: ActivityLogViewProps) {
  const [filterCategory, setFilterCategory] = useState<'All' | 'Customer' | 'Quotation' | 'Order' | 'Payment' | 'Shipment'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLogs = activities.filter(act => {
    const matchesSearch = 
      act.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      act.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      act.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'All' ? true : act.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 text-slate-800 dark:text-slate-100">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="text-left">
          <h2 className="font-sans font-bold text-2xl text-slate-900 dark:text-white leading-tight">Sistem Etkinlik Günlüğü</h2>
          <p className="font-sans text-sm text-slate-500">Tüm iş süreçlerinde yapılan değişikliklerin kronolojik güvenlik ve operasyonel denetimleri.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col">
        {/* Filter Toolbar */}
        <div className="p-4 bg-slate-50/50 dark:bg-slate-850/40 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {(['All', 'Customer', 'Quotation', 'Order', 'Payment', 'Shipment'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`font-sans font-bold text-xs px-3.5 py-1.5 rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                  filterCategory === cat
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-950 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                {cat === 'All' ? 'Tüm Aktiviteler' : CATEGORY_LABELS[cat as keyof typeof CATEGORY_LABELS]}
              </button>
            ))}
          </div>

          <div className="relative w-full md:max-w-xs text-left">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="İşlem, kullanıcı veya rol adına göre ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg pl-9 pr-4 py-2 font-sans text-xs focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 outline-none transition-all"
            />
          </div>
        </div>

        {/* Audit Log Timeline list */}
        <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[600px] overflow-y-auto">
          {filteredLogs.map((log) => {
            const catColors = {
              Customer: 'bg-blue-50 text-blue-700 border-blue-100 dark:bg-blue-955/20 dark:text-blue-400 dark:border-blue-900/30',
              Quotation: 'bg-indigo-50 text-indigo-700 border-indigo-100 dark:bg-indigo-950/20 dark:text-indigo-400 dark:border-indigo-900/30',
              Order: 'bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-955/20 dark:text-amber-400 dark:border-amber-900/30',
              Payment: 'bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-955/20 dark:text-emerald-400 dark:border-emerald-900/30',
              Shipment: 'bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-955/20 dark:text-rose-400 dark:border-rose-900/30'
            };

            return (
              <div key={log.id} className="p-4 hover:bg-slate-50/40 dark:hover:bg-slate-800/20 transition-colors flex items-start gap-4 text-left">
                <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 shrink-0 mt-0.5">
                  <User className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <p className="font-sans text-xs text-slate-800 dark:text-slate-200 font-bold leading-normal">
                      <span className="text-slate-950 dark:text-white font-semibold">{log.user}</span> 
                      <span className="text-[10px] text-slate-400 font-bold ml-1.5 uppercase bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                        {ROLE_LABELS[log.role as keyof typeof ROLE_LABELS] || log.role}
                      </span>
                    </p>
                    <span className="font-sans text-[10px] text-slate-400 font-semibold flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {log.timestamp}
                    </span>
                  </div>
                  <p className="font-sans text-xs text-slate-600 dark:text-slate-400 font-medium mt-1 leading-relaxed">{log.action}</p>
                  
                  <span className={`inline-flex items-center border px-2 py-0.5 rounded-full text-[9px] font-bold mt-2 ${catColors[log.category as keyof typeof catColors]}`}>
                    {CATEGORY_LABELS[log.category as keyof typeof CATEGORY_LABELS] || log.category}
                  </span>
                </div>
              </div>
            );
          })}

          {filteredLogs.length === 0 && (
            <div className="px-6 py-12 text-center text-slate-400">
              <ClipboardList className="w-8 h-8 mx-auto mb-2 text-slate-300" />
              <p className="font-sans font-medium text-xs">Arama kriterlerinize uygun sistem günlüğü bulunamadı.</p>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-4 bg-slate-50/50 dark:bg-slate-850/20 border-t border-slate-200 dark:border-slate-800 text-center">
          <span className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Toplam {filteredLogs.length} sistem denetim günlüğü listelendi
          </span>
        </div>
      </div>
    </div>
  );
}
