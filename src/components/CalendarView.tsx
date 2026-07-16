import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Truck, CreditCard, ShoppingCart, Clock } from 'lucide-react';
import { Order, Payment, Shipment, Quotation } from '../types';

interface CalendarViewProps {
  orders: Order[];
  payments: Payment[];
  shipments: Shipment[];
  quotations: Quotation[];
}

interface CalendarEvent {
  id: string;
  title: string;
  type: 'delivery' | 'payment' | 'order' | 'quotation';
  date: string; // "Oct 24, 2023" style or matching standard
  status?: string;
  amount?: number;
}

const STATUS_LABELS: Record<string, string> = {
  Paid: 'Ödendi',
  Partial: 'Kısmi Ödeme',
  Pending: 'Bekliyor',
  Overdue: 'Gecikmiş',
  Preparing: 'Hazırlanıyor',
  Ready: 'Hazır',
  Shipped: 'Yolda',
  Delivered: 'Teslim Edildi',
  Completed: 'Tamamlandı',
  Cancelled: 'İptal Edildi',
  'Waiting Approval': 'Onay Bekliyor',
  Draft: 'Taslak',
  Approved: 'Onaylandı',
  Rejected: 'Reddedildi',
  Expired: 'Süresi Dolan'
};

export default function CalendarView({ orders, payments, shipments, quotations }: CalendarViewProps) {
  // We'll anchor the default view to October 2023 as our mock data is centered there.
  const [currentYear, setCurrentYear] = useState(2023);
  const [currentMonth, setCurrentMonth] = useState(9); // 0-indexed: 9 = October

  const monthNames = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
  ];

  // Helper to parse dates into comparable formats e.g. "Oct 24, 2023" to Date string
  const parseDateString = (dateStr: string): string => {
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return '';
      return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    } catch {
      return '';
    }
  };

  // Build the list of events from props
  const events: CalendarEvent[] = [];

  shipments.forEach(s => {
    if (s.estDelivery) {
      events.push({
        id: `ship-${s.id}`,
        title: `Teslimat: ${s.customerName} (${s.carrier})`,
        type: 'delivery',
        date: s.estDelivery,
        status: s.status
      });
    }
  });

  payments.forEach(p => {
    if (p.dueDate) {
      events.push({
        id: `pay-${p.id}`,
        title: `Ödeme Vadesi: ${p.customerName}`,
        type: 'payment',
        date: p.dueDate,
        status: p.status,
        amount: p.remainingAmount
      });
    }
  });

  orders.forEach(o => {
    if (o.date) {
      events.push({
        id: `ord-${o.id}`,
        title: `Sipariş: ${o.customerName}`,
        type: 'order',
        date: o.date,
        status: o.status
      });
    }
  });

  quotations.forEach(q => {
    if (q.validUntil) {
      events.push({
        id: `quo-${q.id}`,
        title: `Teklif Geçerlilik: ${q.customerName}`,
        type: 'quotation',
        date: q.validUntil,
        status: q.status
      });
    }
  });

  // Calculate grid days for selected month/year
  const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const prevMonthDays = new Date(currentYear, currentMonth, 0).getDate();

  const daysGrid: { day: number; isCurrentMonth: boolean; dateKey: string }[] = [];

  // Previous month padding
  for (let i = firstDayIndex - 1; i >= 0; i--) {
    const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;
    const d = prevMonthDays - i;
    daysGrid.push({
      day: d,
      isCurrentMonth: false,
      dateKey: `${prevYear}-${prevMonth}-${d}`
    });
  }

  // Current month days
  for (let d = 1; d <= daysInMonth; d++) {
    daysGrid.push({
      day: d,
      isCurrentMonth: true,
      dateKey: `${currentYear}-${currentMonth}-${d}`
    });
  }

  // Next month padding to fill a 6-row (42 cells) layout
  const remainingCells = 42 - daysGrid.length;
  for (let d = 1; d <= remainingCells; d++) {
    const nextMonth = currentMonth === 11 ? 0 : currentMonth + 1;
    const nextYear = currentMonth === 11 ? currentYear + 1 : currentYear;
    daysGrid.push({
      day: d,
      isCurrentMonth: false,
      dateKey: `${nextYear}-${nextMonth}-${d}`
    });
  }

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(prev => prev - 1);
    } else {
      setCurrentMonth(prev => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(prev => prev + 1);
    } else {
      setCurrentMonth(prev => prev + 1);
    }
  };

  // Get events for a specific cell
  const getDayEvents = (dateKey: string) => {
    return events.filter(e => {
      const eventDateKey = parseDateString(e.date);
      return eventDateKey === dateKey;
    });
  };

  const [selectedDateKey, setSelectedDateKey] = useState<string | null>(null);
  const selectedDayEvents = selectedDateKey ? getDayEvents(selectedDateKey) : [];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="text-left">
          <h2 className="font-sans font-bold text-2xl text-slate-900 leading-tight">Operasyonel Takvim</h2>
          <p className="font-sans text-sm text-slate-500">Sevkiyatları, faturaları, teklif geçerlilik sürelerini ve siparişleri tek bir zaman çizelgesinde takip edin.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Calendar Grid Board */}
        <div className="lg:col-span-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col">
          {/* Calendar Controller Header */}
          <div className="p-6 border-b border-slate-150 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-850">
            <div className="flex items-center gap-2.5">
              <CalendarIcon className="w-5 h-5 text-indigo-600" />
              <span className="font-sans font-bold text-slate-800 dark:text-white text-lg">
                {monthNames[currentMonth]} {currentYear}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={handlePrevMonth}
                className="p-2 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer bg-white dark:bg-slate-900"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button 
                onClick={() => {
                  setCurrentYear(2023);
                  setCurrentMonth(9); // Go back to default mock data anchor: Oct 2023
                }}
                className="px-3.5 py-1.5 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 font-sans font-semibold text-xs transition-colors cursor-pointer bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-250"
              >
                Bugün
              </button>
              <button 
                onClick={handleNextMonth}
                className="p-2 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer bg-white dark:bg-slate-900"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Weekdays Labels */}
          <div className="grid grid-cols-7 border-b border-slate-100 dark:border-slate-800 bg-slate-50/20 dark:bg-slate-850/30 text-center py-2 font-sans font-bold text-[10px] uppercase tracking-widest text-slate-400">
            <span>Paz</span>
            <span>Pzt</span>
            <span>Sal</span>
            <span>Çar</span>
            <span>Per</span>
            <span>Cum</span>
            <span>Cmt</span>
          </div>

          {/* Days Grid Cells */}
          <div className="grid grid-cols-7 flex-1 min-h-[500px]">
            {daysGrid.map((cell, idx) => {
              const dayEvents = getDayEvents(cell.dateKey);
              const isSelected = selectedDateKey === cell.dateKey;

              return (
                <div
                  key={idx}
                  onClick={() => setSelectedDateKey(cell.dateKey)}
                  className={`border-b border-r border-slate-100 dark:border-slate-800 p-2.5 flex flex-col justify-between hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors cursor-pointer group min-h-[90px] ${
                    cell.isCurrentMonth ? 'bg-white dark:bg-slate-900' : 'bg-slate-50/30 dark:bg-slate-950/20 text-slate-400 dark:text-slate-600'
                  } ${isSelected ? 'ring-2 ring-indigo-500/20 bg-indigo-50/10 dark:bg-indigo-900/10' : ''}`}
                >
                  <span className={`font-sans font-bold text-xs self-start ${
                    cell.isCurrentMonth ? 'text-slate-700 dark:text-slate-300' : 'text-slate-300 dark:text-slate-700'
                  } ${isSelected ? 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 px-1.5 py-0.5 rounded-md' : ''}`}>
                    {cell.day}
                  </span>
                  
                  {/* Event Indicators */}
                  <div className="space-y-1 mt-2 flex-grow overflow-hidden text-left">
                    {dayEvents.slice(0, 3).map((e, eIdx) => {
                      const colorMap = {
                        delivery: 'bg-blue-550 text-white',
                        payment: e.status === 'Paid' ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white',
                        order: 'bg-amber-500 text-white',
                        quotation: 'bg-indigo-500 text-white'
                      };

                      return (
                        <div
                          key={eIdx}
                          className={`text-[8px] font-sans font-bold px-1.5 py-0.5 rounded-md truncate max-w-full leading-tight shadow-xs ${colorMap[e.type]}`}
                          title={e.title}
                        >
                          {e.title}
                        </div>
                      );
                    })}
                    {dayEvents.length > 3 && (
                      <div className="text-[8px] text-slate-400 font-semibold text-center mt-0.5">
                        +{dayEvents.length - 3} daha
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Date Details panel */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between h-full text-left">
          <div className="space-y-6">
            <div>
              <h3 className="font-sans font-bold text-base text-slate-900 dark:text-white">Günlük Ajanda</h3>
              <p className="font-sans text-xs text-slate-500">Seçilen güne ait işlem adımları.</p>
            </div>

            {selectedDateKey ? (
              <div className="space-y-4">
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-center border border-slate-100 dark:border-slate-700">
                  <span className="font-sans font-bold text-xs text-slate-600 dark:text-slate-300">
                    {selectedDateKey.split('-')[2]} {monthNames[parseInt(selectedDateKey.split('-')[1])]} {selectedDateKey.split('-')[0]}
                  </span>
                </div>

                <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                  {selectedDayEvents.map((e, eIdx) => {
                    const iconMap = {
                      delivery: Truck,
                      payment: CreditCard,
                      order: ShoppingCart,
                      quotation: Clock
                    };
                    const Icon = iconMap[e.type];

                    const textColors = {
                      delivery: 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-950/20',
                      payment: e.status === 'Paid' ? 'text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950/20' : 'text-rose-600 bg-rose-50 dark:text-rose-455 dark:bg-rose-950/20',
                      order: 'text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-950/20',
                      quotation: 'text-indigo-600 bg-indigo-50 dark:text-indigo-400 dark:bg-indigo-950/20'
                    };

                    return (
                      <div key={eIdx} className="p-3 rounded-xl border border-slate-150 dark:border-slate-800 flex items-start gap-2.5">
                        <span className={`p-1.5 rounded-lg shrink-0 ${textColors[e.type]}`}>
                          <Icon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-sans font-bold text-xs text-slate-800 dark:text-slate-200 break-words leading-tight">{e.title}</p>
                          <p className="text-[9px] font-semibold text-slate-400 mt-1 uppercase tracking-wider">
                            Durum: {STATUS_LABELS[e.status || ''] || e.status} {e.amount !== undefined ? `· Kalan: $${e.amount}` : ''}
                          </p>
                        </div>
                      </div>
                    );
                  })}

                  {selectedDayEvents.length === 0 && (
                    <p className="text-center text-slate-400 font-sans text-xs py-10">Bugün için planlanmış işlem adımı bulunmuyor.</p>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center py-20 text-slate-400">
                <CalendarIcon className="w-8 h-8 mx-auto mb-2 text-slate-300 animate-bounce" />
                <p className="font-sans text-xs font-semibold">Planlanan sevk/işlem adımlarını görüntülemek için takvimden bir gün seçin.</p>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
            <h4 className="font-sans font-bold text-xs text-slate-800 dark:text-slate-200 uppercase tracking-widest mb-3">Renk Göstergeleri</h4>
            <div className="space-y-2 text-[10px] font-sans font-bold">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
                <span className="text-slate-500">Teslimatlar / Kargo Sevkleri</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                <span className="text-slate-500">Ödenen Faturalar</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                <span className="text-slate-500">Bekleyen/Gecikmiş Alacaklar</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                <span className="text-slate-500">Planlanan Müşteri Siparişleri</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
                <span className="text-slate-500">Teklif Geçerlilik Süreleri</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
