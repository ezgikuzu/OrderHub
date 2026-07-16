import { useState } from 'react';
import { FileBarChart2, TrendingUp, DollarSign, Percent, Award, Box, Clock } from 'lucide-react';
import { Order, Payment, Quotation, Customer } from '../types';

interface ReportingViewProps {
  orders: Order[];
  payments: Payment[];
  quotations: Quotation[];
  customers: Customer[];
}

export default function ReportingView({ orders, payments, quotations, customers }: ReportingViewProps) {
  const [reportTimeframe, setReportTimeframe] = useState<'Q4-23' | 'Full Year'>('Q4-23');

  // 1. Core aggregates
  const totalSalesVolume = payments.reduce((sum, p) => sum + p.amount, 0);
  const settledRevenue = payments.filter(p => p.status === 'Paid').reduce((sum, p) => sum + p.paidAmount, 0) + payments.filter(p => p.status === 'Partial').reduce((sum, p) => sum + p.paidAmount, 0);
  const pendingRevenue = payments.reduce((sum, p) => sum + p.remainingAmount, 0);

  const totalQuotesCount = quotations.length;
  const approvedQuotesCount = quotations.filter(q => q.status === 'Approved').length;
  const quoteAcceptanceRate = totalQuotesCount > 0 ? Math.round((approvedQuotesCount / totalQuotesCount) * 100) : 0;

  // 2. Monthly sales and order counts metrics (Visual mockup bars)
  const monthlyData = [
    { month: 'Tem', sales: 12400, ordersCount: 15, height: '30%' },
    { month: 'Ağu', sales: 18500, ordersCount: 22, height: '45%' },
    { month: 'Eyl', sales: 24000, ordersCount: 30, height: '60%' },
    { month: 'Eki', sales: 34500, ordersCount: 42, height: '85%' },
    { month: 'Kas', sales: 41200, ordersCount: 49, height: '100%' }
  ];

  // 3. Top customer metric calculations
  const customerMap: { [name: string]: { amount: number; count: number; company: string } } = {};
  orders.forEach(o => {
    const cust = customers.find(c => c.name === o.customerName);
    const company = cust ? cust.company : 'Bağımsız Müşteri';
    if (!customerMap[o.customerName]) {
      customerMap[o.customerName] = { amount: 0, count: 0, company };
    }
    customerMap[o.customerName].amount += o.totalPrice;
    customerMap[o.customerName].count += 1;
  });

  const topCustomers = Object.keys(customerMap)
    .map(name => ({
      name,
      company: customerMap[name].company,
      totalSpent: customerMap[name].amount,
      ordersCount: customerMap[name].count
    }))
    .sort((a, b) => b.totalSpent - a.totalSpent)
    .slice(0, 5);

  // 4. Top selling products calculations
  const productMap: { [product: string]: { count: number; totalSales: number } } = {};
  orders.forEach(o => {
    const items = o.product.split(', ');
    items.forEach(item => {
      if (!productMap[item]) {
        productMap[item] = { count: 0, totalSales: 0 };
      }
      productMap[item].count += o.quantity;
      productMap[item].totalSales += o.totalPrice / items.length; // distribute price equally for simplicity
    });
  });

  const topProducts = Object.keys(productMap)
    .map(product => ({
      name: product,
      unitsSold: productMap[product].count,
      revenueGenerated: productMap[product].totalSales
    }))
    .sort((a, b) => b.unitsSold - a.unitsSold)
    .slice(0, 5);

  return (
    <div className="space-y-6 text-slate-800 dark:text-slate-100">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="text-left">
          <h2 className="font-sans font-bold text-2xl text-slate-900 dark:text-white leading-tight">Raporlar ve Analizler</h2>
          <p className="font-sans text-sm text-slate-500">Şirket gelir eğilimlerini, müşteri yaşam boyu değerini ve operasyonel metrikleri görselleştirin.</p>
        </div>
        <div>
          <select 
            value={reportTimeframe} 
            onChange={(e) => setReportTimeframe(e.target.value as any)}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-sans text-xs font-semibold py-2.5 pl-3 pr-8 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/20 outline-none cursor-pointer shadow-xs text-slate-700 dark:text-slate-255"
          >
            <option value="Q4-23">Q4 - 2023 Mali Yılı</option>
            <option value="Full Year">Yıllık Kümülatif</option>
          </select>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4 text-left animate-in fade-in duration-150">
          <div className="p-3 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 rounded-xl">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-widest">Toplam Hacim</p>
            <h3 className="font-sans font-bold text-lg text-slate-900 dark:text-white mt-0.5">${totalSalesVolume.toLocaleString(undefined, {minimumFractionDigits: 2})}</h3>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4 text-left animate-in fade-in duration-150">
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 rounded-xl">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <p className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tahsil Edilen Tutar</p>
            <h3 className="font-sans font-bold text-lg text-emerald-605 mt-0.5">${settledRevenue.toLocaleString(undefined, {minimumFractionDigits: 2})}</h3>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4 text-left animate-in fade-in duration-150">
          <div className="p-3 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-455 rounded-xl">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-widest">Bekleyen Alacaklar</p>
            <h3 className="font-sans font-bold text-lg text-rose-600 mt-0.5">${pendingRevenue.toLocaleString(undefined, {minimumFractionDigits: 2})}</h3>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4 text-left animate-in fade-in duration-150">
          <div className="p-3 bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 rounded-xl">
            <Percent className="w-6 h-6" />
          </div>
          <div>
            <p className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-widest">Teklif Dönüşümü</p>
            <h3 className="font-sans font-bold text-lg text-slate-900 dark:text-white mt-0.5">%{quoteAcceptanceRate} Kabul Oranı</h3>
          </div>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Trend Bar Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <div className="text-left">
              <h3 className="font-sans font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <FileBarChart2 className="w-5 h-5 text-indigo-600" />
                <span>Aylık Satış Tutarları ve Sipariş Adetleri</span>
              </h3>
              <p className="font-sans text-xs text-slate-500">Faturalandırılan toplam ödeme tutarlarının genel görünümü.</p>
            </div>
            <span className="text-[10px] font-bold font-mono text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 dark:text-indigo-400 px-2.5 py-1 rounded-md uppercase tracking-wider">Satış Hacmi</span>
          </div>

          <div className="flex-grow flex items-end justify-between gap-6 min-h-[220px] relative pb-6 border-b border-slate-100 dark:border-slate-800">
            {/* Grid line guidelines */}
            <div className="absolute inset-x-0 top-0 bottom-6 flex flex-col justify-between pointer-events-none opacity-20">
              <div className="border-b border-slate-200 dark:border-slate-700 w-full"></div>
              <div className="border-b border-slate-200 dark:border-slate-700 w-full"></div>
              <div className="border-b border-slate-200 dark:border-slate-700 w-full"></div>
            </div>

            {monthlyData.map((d, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 z-10">
                <div className="w-full flex items-end justify-center gap-1.5 h-36">
                  {/* Sales volume bar */}
                  <div 
                    className="w-8 bg-indigo-600/30 hover:bg-indigo-600 rounded-t-lg relative group transition-all duration-300 cursor-pointer"
                    style={{ height: d.height }}
                  >
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 bg-slate-900 text-white text-[9px] py-1 px-2 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none font-bold z-20">
                      ${d.sales.toLocaleString()}
                    </div>
                  </div>
                  {/* Orders count bar */}
                  <div 
                    className="w-3 bg-amber-500/30 hover:bg-amber-500 rounded-t-sm relative group transition-all duration-300 cursor-pointer"
                    style={{ height: `${(d.ordersCount / 50) * 100}%` }}
                  >
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 bg-slate-900 text-white text-[9px] py-1 px-2 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none font-bold z-20">
                      {d.ordersCount} Sipariş
                    </div>
                  </div>
                </div>
                <span className="font-sans font-bold text-[10px] text-slate-400 uppercase tracking-wider">{d.month}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center text-[10px] text-slate-400 font-sans font-semibold pt-4">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-indigo-500 inline-block"></span>
              <span>Faturalandırılan Gelir ($)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-amber-500 inline-block"></span>
              <span>Kayıtlı Siparişler (#)</span>
            </div>
          </div>
        </div>

        {/* Revenue Cashflow Distribution */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 flex flex-col justify-between">
          <div className="text-left">
            <h3 className="font-sans font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
              <span>Gelir Analizi</span>
            </h3>
            <p className="font-sans text-xs text-slate-500">Tahsil edilen sermaye ile bekleyen alacakların karşılaştırılması.</p>
          </div>

          {/* Graphical comparison bar */}
          <div className="my-8 space-y-4">
            <div className="h-6 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden flex shadow-inner">
              <div 
                className="bg-emerald-500 h-full transition-all" 
                style={{ width: `${(settledRevenue / (totalSalesVolume || 1)) * 100}%` }}
                title={`Tahsil Edilen: %${Math.round((settledRevenue / (totalSalesVolume || 1)) * 100)}`}
              ></div>
              <div 
                className="bg-rose-500 h-full transition-all" 
                style={{ width: `${(pendingRevenue / (totalSalesVolume || 1)) * 100}%` }}
                title={`Bekleyen: %${Math.round((pendingRevenue / (totalSalesVolume || 1)) * 100)}`}
              ></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-xl border border-emerald-100 dark:border-emerald-900 text-center">
                <span className="font-sans font-bold text-[9px] text-emerald-600 dark:text-emerald-450 uppercase tracking-wider block">Ödenen (Tahsil)</span>
                <span className="font-sans font-bold text-sm text-slate-800 dark:text-slate-200">${settledRevenue.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                <span className="text-[9px] text-slate-400 block mt-0.5">
                  Netin %{totalSalesVolume > 0 ? Math.round((settledRevenue / totalSalesVolume) * 100) : 0}'i
                </span>
              </div>
              <div className="p-3 bg-rose-50/50 dark:bg-rose-950/20 rounded-xl border border-rose-100 dark:border-rose-900 text-center">
                <span className="font-sans font-bold text-[9px] text-rose-600 dark:text-rose-455 uppercase tracking-wider block">Kalan Alacak</span>
                <span className="font-sans font-bold text-sm text-slate-800 dark:text-slate-200">${pendingRevenue.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                <span className="text-[9px] text-slate-400 block mt-0.5">
                  Netin %{totalSalesVolume > 0 ? Math.round((pendingRevenue / totalSalesVolume) * 100) : 0}'i
                </span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-center border border-slate-100 dark:border-slate-700">
            <span className="font-sans font-medium text-[10px] text-slate-500 dark:text-slate-400">
              Analiz edilen toplam ciro: <strong>${totalSalesVolume.toLocaleString()}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Tables Row: Top Products & Customers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Customers */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-150 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850 flex justify-between items-center">
            <h3 className="font-sans font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="w-4 h-4 text-indigo-600" />
              <span>En Çok Harcama Yapan Müşteriler</span>
            </h3>
            <span className="text-[9px] font-bold font-mono text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 dark:text-indigo-400 px-2 py-0.5 rounded uppercase tracking-wider">Yaşam Boyu Harcama</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50/30 dark:bg-slate-800/20 border-b border-slate-100 dark:border-slate-800 text-slate-400">
                  <th className="px-5 py-3 font-sans font-bold uppercase tracking-wider">Müşteri Yetkili</th>
                  <th className="px-5 py-3 font-sans font-bold uppercase tracking-wider">Şirket</th>
                  <th className="px-5 py-3 font-sans font-bold uppercase tracking-wider">Sipariş Sayısı</th>
                  <th className="px-5 py-3 font-sans font-bold uppercase tracking-wider text-right">Toplam Harcama</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-left">
                {topCustomers.map((cust, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="px-5 py-3.5 font-bold text-slate-800 dark:text-slate-200">{cust.name}</td>
                    <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400">{cust.company}</td>
                    <td className="px-5 py-3.5 font-medium text-slate-600 dark:text-slate-400">{cust.ordersCount} sipariş</td>
                    <td className="px-5 py-3.5 text-right font-bold text-slate-900 dark:text-white">${cust.totalSpent.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                  </tr>
                ))}
                {topCustomers.length === 0 && (
                  <tr>
                    <td colSpan={4} className="text-center py-10 text-slate-400">Aktif harcama yapan müşteri kaydı bulunamadı.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Selling Products */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-150 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850 flex justify-between items-center">
            <h3 className="font-sans font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Box className="w-4 h-4 text-indigo-600" />
              <span>En Çok Satan Ürünler</span>
            </h3>
            <span className="text-[9px] font-bold font-mono text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 dark:text-indigo-400 px-2 py-0.5 rounded uppercase tracking-wider">Satılan Birim Adedi</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50/30 dark:bg-slate-800/20 border-b border-slate-100 dark:border-slate-800 text-slate-400">
                  <th className="px-5 py-3 font-sans font-bold uppercase tracking-wider">Ürün / Hizmet Adı</th>
                  <th className="px-5 py-3 font-sans font-bold uppercase tracking-wider text-center">Toplam Adet</th>
                  <th className="px-5 py-3 font-sans font-bold uppercase tracking-wider text-right">Tahmini Pay Geliri</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-left">
                {topProducts.map((prod, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="px-5 py-3.5 font-bold text-slate-800 dark:text-slate-200">{prod.name}</td>
                    <td className="px-5 py-3.5 text-center font-bold text-indigo-600 dark:text-indigo-400">{prod.unitsSold} adet</td>
                    <td className="px-5 py-3.5 text-right font-bold text-slate-900 dark:text-white">${prod.revenueGenerated.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                  </tr>
                ))}
                {topProducts.length === 0 && (
                  <tr>
                    <td colSpan={3} className="text-center py-10 text-slate-400">Satışı gerçekleşen ürün kaydı bulunamadı.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
