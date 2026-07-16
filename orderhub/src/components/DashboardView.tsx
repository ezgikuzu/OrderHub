import { useState } from 'react';
import { 
  Users, 
  ShoppingCart, 
  Clock, 
  Truck, 
  DollarSign, 
  ArrowRight, 
  CreditCard,
  Building,
  Wallet,
  ClipboardList
} from 'lucide-react';
import { Customer, Order, Payment, Shipment, Quotation, ActivityLog } from '../types';

interface DashboardViewProps {
  customers: Customer[];
  orders: Order[];
  payments: Payment[];
  shipments: Shipment[];
  quotations: Quotation[];
  activities: ActivityLog[];
  onNavigate: (tab: string) => void;
}

export default function DashboardView({
  customers,
  orders,
  payments,
  shipments,
  quotations,
  activities,
  onNavigate
}: DashboardViewProps) {
  const [timeframe, setTimeframe] = useState<'Last 6 Months' | 'Last Year'>('Last 6 Months');

  // Compute actual counts from persistent state
  const totalCustomers = customers.length;
  const activeOrders = orders.filter(o => o.status !== 'Completed' && o.status !== 'Cancelled').length;
  const pendingQuotations = quotations.filter(q => q.status === 'Waiting Approval').length;
  
  // Tahsil Edilecek Tutar (Remaining balance on payments)
  const remainingPaymentsToCollect = payments.reduce((sum, p) => sum + p.remainingAmount, 0);

  // Today's deliveries (Preparing, Ready, Shipped shipments)
  const todaysDeliveries = shipments.filter(s => s.status !== 'Delivered').length;

  // Conversion rate (Acceptance Rate)
  const approvedQuotes = quotations.filter(q => q.status === 'Approved').length;
  const totalQuotes = quotations.length;
  const quoteAcceptanceRate = totalQuotes > 0 ? Math.round((approvedQuotes / totalQuotes) * 100) : 0;

  // Visual CSS charts monthly mapping
  const chartData = timeframe === 'Last 6 Months' 
    ? [
        { label: 'Oca', amount: '$15.2k', height: '40%' },
        { label: 'Şub', amount: '$18.8k', height: '55%' },
        { label: 'Mar', amount: '$16.5k', height: '48%' },
        { label: 'Nis', amount: '$24.2k', height: '72%' },
        { label: 'May', amount: '$29.1k', height: '85%' },
        { label: 'Haz', amount: '$34.5k', height: '100%' }
      ]
    : [
        { label: 'Tem', amount: '$28.1k', height: '65%' },
        { label: 'Ağu', amount: '$31.5k', height: '75%' },
        { label: 'Eyl', amount: '$27.8k', height: '60%' },
        { label: 'Eki', amount: '$35.2k', height: '80%' },
        { label: 'Kas', amount: '$42.1k', height: '90%' },
        { label: 'Ara', amount: '$49.8k', height: '100%' }
      ];

  return (
    <div className="space-y-6 text-slate-800 dark:text-slate-100">
      {/* Top operational summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        
        {/* Total Customers */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300 group">
          <div className="flex justify-between items-start mb-3">
            <span className="p-2.5 bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
              <Users className="w-5 h-5" />
            </span>
            <span className="text-emerald-650 font-sans font-bold text-[10px] tracking-wider bg-emerald-50 dark:bg-emerald-950/20 px-2 py-0.5 rounded-md">Büyüme</span>
          </div>
          <p className="font-sans text-xs font-semibold text-slate-400 uppercase tracking-wider">Toplam Müşteri</p>
          <h3 className="font-sans font-bold text-2xl mt-1 text-slate-900 dark:text-white">{totalCustomers}</h3>
        </div>

        {/* Active Orders */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300 group">
          <div className="flex justify-between items-start mb-3">
            <span className="p-2.5 bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 rounded-xl group-hover:bg-amber-600 group-hover:text-white transition-colors duration-300">
              <ShoppingCart className="w-5 h-5" />
            </span>
            <span className="text-amber-600 font-sans font-bold text-[10px] tracking-wider bg-amber-50 dark:bg-amber-950/20 px-2 py-0.5 rounded-md">Aktif</span>
          </div>
          <p className="font-sans text-xs font-semibold text-slate-400 uppercase tracking-wider">Aktif Siparişler</p>
          <h3 className="font-sans font-bold text-2xl mt-1 text-slate-900 dark:text-white">{activeOrders}</h3>
        </div>

        {/* Pending Quotations */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300 group">
          <div className="flex justify-between items-start mb-3">
            <span className="p-2.5 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-650 dark:text-indigo-400 rounded-xl group-hover:bg-indigo-650 group-hover:text-white transition-colors duration-300">
              <Clock className="w-5 h-5" />
            </span>
            <span className="text-indigo-600 font-sans font-bold text-[10px] tracking-wider bg-indigo-50 dark:bg-indigo-950/20 px-2 py-0.5 rounded-md">Bekleyen</span>
          </div>
          <p className="font-sans text-xs font-semibold text-slate-400 uppercase tracking-wider">Bekleyen Teklifler</p>
          <h3 className="font-sans font-bold text-2xl mt-1 text-slate-900 dark:text-white">{pendingQuotations}</h3>
        </div>

        {/* Outstanding billing to collect */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300 group">
          <div className="flex justify-between items-start mb-3">
            <span className="p-2.5 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-455 rounded-xl group-hover:bg-rose-600 group-hover:text-white transition-colors duration-300">
              <DollarSign className="w-5 h-5" />
            </span>
            <span className="text-rose-655 font-sans font-bold text-[10px] tracking-wider bg-rose-50 dark:bg-rose-950/20 px-2 py-0.5 rounded-md">Faturalar</span>
          </div>
          <p className="font-sans text-xs font-semibold text-slate-400 uppercase tracking-wider">Tahsil Edilecek Tutar</p>
          <h3 className="font-sans font-bold text-lg mt-2 text-rose-600 font-bold">${remainingPaymentsToCollect.toLocaleString()}</h3>
        </div>

        {/* Today's Deliveries */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300 group">
          <div className="flex justify-between items-start mb-3">
            <span className="p-2.5 bg-slate-50 dark:bg-slate-800/40 text-slate-655 dark:text-slate-300 rounded-xl group-hover:bg-slate-800 group-hover:text-white transition-colors duration-300">
              <Truck className="w-5 h-5" />
            </span>
            <span className="text-indigo-650 font-sans font-bold text-[10px] tracking-wider bg-indigo-50 dark:bg-indigo-900/20 px-2 py-0.5 rounded-md">Lojistik</span>
          </div>
          <p className="font-sans text-xs font-semibold text-slate-400 uppercase tracking-wider">Aktif Sevkiyatlar</p>
          <h3 className="font-sans font-bold text-2xl mt-1 text-slate-900 dark:text-white">{todaysDeliveries}</h3>
        </div>

      </div>

      {/* Charts & Secondary Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Revenue Chart Area */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-150 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-850">
            <div className="text-left">
              <h2 className="font-sans font-bold text-base text-slate-900 dark:text-white">Gelir Akışı Grafiği</h2>
              <p className="font-sans text-xs text-slate-500">Mevcut mali dönemleri takip eden operasyon istatistikleri.</p>
            </div>
            <select 
              value={timeframe} 
              onChange={(e) => setTimeframe(e.target.value as any)}
              className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg font-sans text-xs font-semibold py-1.5 pl-3 pr-8 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/20 outline-none cursor-pointer text-slate-700 dark:text-slate-200"
            >
              <option value="Last 6 Months">Son 6 Ay</option>
              <option value="Last Year">Son 1 Yıl</option>
            </select>
          </div>

          <div className="flex-1 p-6 flex items-end justify-between gap-6 min-h-[220px] relative">
            {/* Legend grid lines */}
            <div className="absolute inset-x-6 top-6 bottom-14 flex flex-col justify-between pointer-events-none opacity-20">
              <div className="border-b border-slate-150 dark:border-slate-850 w-full"></div>
              <div className="border-b border-slate-150 dark:border-slate-850 w-full"></div>
              <div className="border-b border-slate-150 dark:border-slate-850 w-full"></div>
            </div>

            {/* Bars Visualization */}
            <div className="absolute inset-x-6 bottom-14 h-[70%] flex items-end justify-between px-4">
              {chartData.map((data, idx) => (
                <div 
                  key={idx} 
                  className="w-12 bg-indigo-655/30 hover:bg-indigo-605 rounded-t-lg relative group transition-all duration-350 cursor-pointer"
                  style={{ height: data.height }}
                >
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-900 text-white text-[10px] py-1 px-2.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none z-10 font-mono font-bold shadow-md">
                    {data.amount}
                  </div>
                </div>
              ))}
            </div>

            {/* Legend X-Axis */}
            <div className="absolute bottom-4 left-6 right-6 flex justify-between text-[10px] font-sans font-bold text-slate-400 uppercase tracking-widest px-4 border-t border-slate-100 dark:border-slate-800 pt-3">
              {chartData.map((data, idx) => (
                <span key={idx}>{data.label}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Quotation acceptance rate card */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col p-6 justify-between">
          <div className="text-left">
            <h2 className="font-sans font-bold text-base text-slate-900 dark:text-white">Teklif Dönüşüm Oranı</h2>
            <p className="font-sans text-xs text-slate-500">Teklif kabul oranları istatistikleri.</p>
          </div>

          <div className="flex flex-col items-center justify-center my-6 space-y-4">
            <div className="relative w-32 h-32 flex items-center justify-center rounded-full bg-slate-50 dark:bg-slate-800 border-4 border-slate-100 dark:border-slate-700 shadow-inner">
              <span className="font-sans font-bold text-2xl text-slate-900 dark:text-white">{quoteAcceptanceRate}%</span>
              <span className="text-[9px] font-bold text-slate-400 absolute bottom-4 uppercase tracking-widest">Oran</span>
            </div>
            
            <div className="text-center font-sans text-xs space-y-1 text-slate-500">
              <p>Oluşturulan Toplam Teklif: <strong>{totalQuotes}</strong></p>
              <p>Onaylanan Sözleşmeler: <strong>{approvedQuotes}</strong></p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('quotations')}
            className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-750 text-indigo-655 dark:text-indigo-400 border border-slate-200 dark:border-slate-700 rounded-xl font-sans font-bold text-xs shadow-xs transition-colors cursor-pointer text-center"
          >
            Teklif Süreçlerini İncele
          </button>
        </div>

      </div>

      {/* Recent Orders & Delivery Tracking */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Latest Activity Logs Timeline */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
          <div className="p-6 border-b border-slate-150 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-850">
            <h2 className="font-sans font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-indigo-600" />
              <span>Son Aktiviteler (Sistem Denetimleri)</span>
            </h2>
            <button 
              onClick={() => onNavigate('activity_logs')}
              className="text-indigo-650 dark:text-indigo-455 font-sans font-bold text-xs hover:underline flex items-center gap-1 cursor-pointer bg-transparent border-none"
            >
              <span>Tümünü Görüntüle</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Activity items */}
          <div className="p-6 space-y-4 flex-1 overflow-y-auto max-h-[300px] text-left">
            {activities.slice(0, 4).map((log) => (
              <div key={log.id} className="flex gap-3 text-xs font-sans">
                <span className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5 shrink-0"></span>
                <div>
                  <p className="font-bold text-slate-800 dark:text-slate-200">
                    {log.user} ({log.role === 'Admin' ? 'Yönetici' : log.role === 'Sales' ? 'Satış' : log.role === 'Accounting' ? 'Muhasebe' : 'Depo'}) - <span className="font-normal text-slate-655 dark:text-slate-400">{log.action}</span>
                  </p>
                  <p className="text-[9px] text-slate-400 mt-0.5">{log.timestamp} · {log.category === 'Customer' ? 'Müşteri' : log.category === 'Quotation' ? 'Teklif' : log.category === 'Order' ? 'Sipariş' : log.category === 'Payment' ? 'Ödeme' : 'Sevkiyat'}</p>
                </div>
              </div>
            ))}
            {activities.length === 0 && (
              <p className="text-center text-slate-400 font-sans py-10">Yakın zamanda sistem aktivitesi bulunamadı.</p>
            )}
          </div>
        </div>

        {/* Latest Payments List */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
          <div className="p-6 border-b border-slate-150 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850 text-left">
            <h2 className="font-sans font-bold text-base text-slate-900 dark:text-white">Son Ödemeler</h2>
            <p className="font-sans text-xs text-slate-500">Gerçek zamanlı kasa/ödeme akışı.</p>
          </div>

          <div className="p-4 space-y-3 flex-1 overflow-y-auto max-h-[310px]">
            {payments.slice(0, 3).map((pay) => {
              const isCard = pay.method === 'Card';
              const isBank = pay.method === 'Bank';
              
              return (
                <div 
                  key={pay.id} 
                  className="flex items-center justify-between p-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 rounded-xl border border-transparent hover:border-slate-100 dark:hover:border-slate-750 transition-all group cursor-pointer text-xs"
                  onClick={() => onNavigate('payments')}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center ${
                      isCard 
                        ? 'bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-450' 
                        : isBank 
                          ? 'bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-450' 
                          : 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600'
                    }`}>
                      {isCard ? <CreditCard className="w-4 h-4" /> : isBank ? <Building className="w-4 h-4" /> : <Wallet className="w-4 h-4" />}
                    </div>
                    <div className="text-left">
                      <p className="font-sans font-bold text-slate-905 dark:text-slate-100">{pay.customerName}</p>
                      <p className="font-mono text-[9px] font-semibold text-slate-400 uppercase tracking-wider">{pay.method === 'Card' ? 'Kredi Kartı' : pay.method === 'Bank' ? 'Havale/EFT' : 'Nakit'} · {pay.id}</p>
                    </div>
                  </div>
                  <span className="font-sans font-bold text-slate-900 dark:text-white group-hover:text-indigo-650 transition-colors">${pay.amount.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                </div>
              );
            })}
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-800/20 text-center border-t border-slate-100 dark:border-slate-800 rounded-b-2xl">
            <button 
              onClick={() => onNavigate('payments')} 
              className="font-sans font-bold text-xs text-indigo-600 hover:text-indigo-700 hover:underline cursor-pointer bg-transparent border-none"
            >
              Tüm Ödemeleri Görüntüle
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
