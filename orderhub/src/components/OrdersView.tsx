import { useState } from 'react';
import { 
  ShoppingCart, 
  Trash2, 
  X, 
  Plus, 
  Printer, 
  CheckCircle, 
  List,
  KanbanSquare,
  ArrowRight,
  ArrowLeft,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { Order } from '../types';

interface OrdersViewProps {
  orders: Order[];
  onDeleteOrder: (id: string) => void;
  onUpdateOrderStatus: (id: string, status: Order['status']) => void;
  onAddNewClick: () => void;
  searchTerm: string;
  showAlert: (message: string, type?: 'info' | 'success' | 'warning' | 'danger', title?: string) => void;
}

const STATUS_LABELS = {
  New: 'Yeni Sipariş',
  Preparing: 'Hazırlanıyor',
  'Waiting Payment': 'Ödeme Bekliyor',
  Ready: 'Hazır',
  Shipped: 'Gönderildi',
  Delivered: 'Teslim Edildi',
  Completed: 'Tamamlandı',
  Cancelled: 'İptal Edildi'
};

const PRIORITY_LABELS = {
  Low: 'Düşük',
  Medium: 'Orta',
  High: 'Yüksek'
};

export default function OrdersView({
  orders,
  onDeleteOrder,
  onUpdateOrderStatus,
  onAddNewClick,
  searchTerm,
  showAlert
}: OrdersViewProps) {
  const [activeTab, setActiveTab] = useState<'All' | Order['status']>('All');
  const [selectedOrd, setSelectedOrd] = useState<Order | null>(null);

  // View state switcher: 'list' or 'kanban'
  const [viewMode, setViewMode] = useState<'list' | 'kanban'>('list');

  // Kanban statuses list
  const kanbanStatuses: Order['status'][] = ['New', 'Preparing', 'Waiting Payment', 'Ready', 'Shipped', 'Delivered', 'Completed', 'Cancelled'];

  // Metrics
  const totalCount = orders.length;
  const completedCount = orders.filter(o => o.status === 'Completed').length;
  const processingCount = orders.filter(o => o.status === 'Preparing' || o.status === 'New').length;
  const pendingCount = orders.filter(o => o.status === 'Waiting Payment').length;

  // Filter listings
  const filteredOrders = orders.filter(o => {
    const matchesSearch = 
      o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = 
      activeTab === 'All' ? true : o.status === activeTab;

    return matchesSearch && matchesStatus;
  });

  const handleRowClick = (ord: Order) => {
    setSelectedOrd(ord);
  };

  const handleStatusTransition = (status: Order['status']) => {
    if (!selectedOrd) return;
    onUpdateOrderStatus(selectedOrd.id, status);
    
    // Update local drawer state view
    setSelectedOrd({
      ...selectedOrd,
      status
    });
  };

  const handleMoveKanbanStatus = (ordId: string, currentStatus: Order['status'], direction: 'forward' | 'backward') => {
    const currentIndex = kanbanStatuses.indexOf(currentStatus);
    let nextIndex = direction === 'forward' ? currentIndex + 1 : currentIndex - 1;

    // Boundary check
    if (nextIndex < 0 || nextIndex >= kanbanStatuses.length) return;

    const nextStatus = kanbanStatuses[nextIndex];
    onUpdateOrderStatus(ordId, nextStatus);
  };

  const handlePrintInvoice = (id: string) => {
    showAlert(`${id} Siparişi için fatura yazdırma şablonu oluşturuluyor. Yazdırma penceresi açılıyor...`, 'success', 'Faturayı Yazdır');
    window.print();
  };

  const handleFulfillOrder = (ord: Order) => {
    onUpdateOrderStatus(ord.id, 'Completed');
    setSelectedOrd({
      ...ord,
      status: 'Completed'
    });
    showAlert(`${ord.customerName} için tamamlama süreci başlatıldı. Sipariş 'Tamamlandı' olarak işaretlendi ve sevkiyat kuyruğuna gönderildi!`, 'success', 'Sipariş Tamamlandı');
  };

  return (
    <div className="relative text-slate-800 dark:text-slate-100">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="text-left">
            <h2 className="font-sans font-bold text-2xl text-slate-900 dark:text-white leading-tight">Müşteri Siparişleri</h2>
            <p className="font-sans text-sm text-slate-500">Operasyonel süreçleri, fatura hazırlıklarını ve Kanban sipariş aşamalarını takip edin.</p>
          </div>
          <div className="flex items-center gap-3">
            {/* View Mode Toggle Button */}
            <div className="flex bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-1 shadow-xs shrink-0">
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg flex items-center gap-1.5 font-sans font-bold text-xs cursor-pointer transition-colors ${
                  viewMode === 'list' ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
                title="Liste Görünümü"
              >
                <List className="w-4 h-4" />
                <span className="hidden sm:inline">Liste</span>
              </button>
              <button
                onClick={() => setViewMode('kanban')}
                className={`p-1.5 rounded-lg flex items-center gap-1.5 font-sans font-bold text-xs cursor-pointer transition-colors ${
                  viewMode === 'kanban' ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
                title="Kanban Tahtası"
              >
                <KanbanSquare className="w-4 h-4" />
                <span className="hidden sm:inline">Kanban</span>
              </button>
            </div>

            <button 
              id="btn-add-order-view"
              onClick={onAddNewClick}
              className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-sans font-semibold text-xs shadow-sm shadow-indigo-100 dark:shadow-none transition-all cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Sipariş Oluştur</span>
            </button>
          </div>
        </div>

        {/* Stats Summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs text-left">
            <p className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Toplam Aktif Sipariş</p>
            <span className="font-sans font-bold text-xl text-slate-900 dark:text-white">{totalCount}</span>
          </div>
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs text-left">
            <p className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Tamamlanma Oranı</p>
            <span className="font-sans font-bold text-xl text-emerald-600">{completedCount} Tamamlandı</span>
          </div>
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs text-left">
            <p className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Hazırlık Aşamasında</p>
            <span className="font-sans font-bold text-xl text-blue-650">{processingCount} Operasyonda</span>
          </div>
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs text-left">
            <p className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Ödeme Bekleyenler</p>
            <span className="font-sans font-bold text-xl text-amber-600">{pendingCount} Bekliyor</span>
          </div>
        </div>

        {/* Dynamic Display of List View vs Kanban View */}
        {viewMode === 'list' ? (
          /* LIST VIEW */
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden animate-in fade-in duration-200">
            <div className="px-6 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850 flex justify-between items-center">
              <div className="flex gap-4 overflow-x-auto scrollbar-hide">
                {['All', ...kanbanStatuses].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`font-sans font-bold text-xs pb-1 border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                      activeTab === tab 
                        ? 'text-indigo-600 border-indigo-600' 
                        : 'text-slate-500 border-transparent hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {tab === 'All' ? 'Tüm Siparişler' : STATUS_LABELS[tab as keyof typeof STATUS_LABELS]}
                  </button>
                ))}
              </div>
              <div className="text-xs font-semibold text-slate-400">
                {filteredOrders.length} sipariş listelendi
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/40 dark:bg-slate-800/10 border-b border-slate-150 dark:border-slate-800 text-slate-455">
                    <th className="px-6 py-3.5 font-sans font-bold text-xs uppercase tracking-wider">Sipariş ID</th>
                    <th className="px-6 py-3.5 font-sans font-bold text-xs uppercase tracking-wider">Müşteri</th>
                    <th className="px-6 py-3.5 font-sans font-bold text-xs uppercase tracking-wider">Ürün / Hizmet</th>
                    <th className="px-6 py-3.5 font-sans font-bold text-xs uppercase tracking-wider">Toplam Fiyat</th>
                    <th className="px-6 py-3.5 font-sans font-bold text-xs uppercase tracking-wider">Tahmini Teslim</th>
                    <th className="px-6 py-3.5 font-sans font-bold text-xs uppercase tracking-wider">Öncelik</th>
                    <th className="px-6 py-3.5 font-sans font-bold text-xs uppercase tracking-wider">Durum</th>
                    <th className="px-6 py-3.5 font-sans font-bold text-xs uppercase tracking-wider text-right">İşlemler</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-sans text-xs">
                  {filteredOrders.map((ord) => {
                    const priorityColors = {
                      Low: 'bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
                      Medium: 'bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400',
                      High: 'bg-rose-50 text-rose-700 dark:bg-rose-950/20 dark:text-rose-455'
                    };

                    return (
                      <tr 
                        key={ord.id} 
                        onClick={() => handleRowClick(ord)}
                        className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group cursor-pointer"
                      >
                        <td className="px-6 py-4 font-bold text-indigo-655 dark:text-indigo-400">{ord.id}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3 text-left">
                            <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-900/20 text-indigo-650 dark:text-indigo-400 font-sans font-bold text-xs flex items-center justify-center">
                              {ord.customerInitials}
                            </div>
                            <div>
                              <p className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-650 transition-colors">{ord.customerName}</p>
                              <p className="text-[10px] text-slate-400">{ord.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-slate-700 dark:text-slate-355 font-medium text-left">{ord.product}</td>
                        <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">${ord.totalPrice.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                        <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{ord.status === 'Completed' ? 'Tamamlandı' : ord.estDeliveryDate}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold ${priorityColors[ord.priority]}`}>
                            {PRIORITY_LABELS[ord.priority]}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            ord.status === 'Completed' 
                              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400' 
                              : ord.status === 'Cancelled'
                                ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/20 dark:text-rose-455'
                                : ord.status === 'Waiting Payment'
                                  ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-405'
                                  : 'bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-405'
                          }`}>
                            {STATUS_LABELS[ord.status]}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            {ord.status !== 'Completed' && (
                              <button 
                                onClick={() => handleFulfillOrder(ord)}
                                className="p-1.5 text-slate-500 hover:text-emerald-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                                title="Siparişi Tamamla"
                              >
                                <CheckCircle className="w-4 h-4" />
                              </button>
                            )}
                            <button 
                              onClick={() => handlePrintInvoice(ord.id)}
                              className="p-1.5 text-slate-500 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                              title="Faturayı Yazdır"
                            >
                              <Printer className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => {
                                if (confirm(`${ord.id} numaralı sipariş kaydını iptal edip silmek istediğinizden emin misiniz?`)) {
                                  onDeleteOrder(ord.id);
                                  if (selectedOrd?.id === ord.id) setSelectedOrd(null);
                                }
                              }}
                              className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg transition-colors cursor-pointer"
                              title="Siparişi Sil"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}

                  {filteredOrders.length === 0 && (
                    <tr>
                      <td colSpan={8} className="px-6 py-12 text-center text-slate-400">
                        <AlertCircle className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                        <p className="font-sans font-medium text-sm">Kriterlere uygun sipariş bulunamadı.</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* KANBAN BOARD VIEW */
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide h-[600px] animate-in fade-in duration-200">
            {kanbanStatuses.map((status) => {
              const statusOrders = orders.filter(o => o.status === status && (
                o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                o.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                o.product.toLowerCase().includes(searchTerm.toLowerCase())
              ));

              const headerColors = {
                New: 'border-blue-500 text-blue-600 bg-blue-50/40 dark:bg-blue-950/25',
                Preparing: 'border-indigo-500 text-indigo-600 bg-indigo-50/40 dark:bg-indigo-950/25',
                'Waiting Payment': 'border-amber-500 text-amber-600 bg-amber-50/40 dark:bg-amber-950/25',
                Ready: 'border-purple-500 text-purple-600 bg-purple-50/40 dark:bg-purple-950/25',
                Shipped: 'border-cyan-500 text-cyan-600 bg-cyan-50/40 dark:bg-cyan-950/25',
                Delivered: 'border-teal-500 text-teal-600 bg-teal-50/40 dark:bg-teal-950/25',
                Completed: 'border-emerald-500 text-emerald-600 bg-emerald-50/40 dark:bg-emerald-950/25',
                Cancelled: 'border-rose-500 text-rose-600 bg-rose-50/40 dark:bg-rose-950/25'
              };

              return (
                <div 
                  key={status} 
                  className="w-72 bg-slate-50/50 dark:bg-slate-900/60 rounded-2xl p-4 flex flex-col max-h-full shrink-0 border border-slate-200 dark:border-slate-800"
                >
                  {/* Column Header */}
                  <div className={`p-3 border-l-4 rounded-r-xl flex justify-between items-center mb-3 ${headerColors[status]}`}>
                    <span className="font-sans font-bold text-xs">{STATUS_LABELS[status]}</span>
                    <span className="text-[10px] font-mono font-bold bg-white dark:bg-slate-850 px-2 py-0.5 rounded shadow-xs">
                      {statusOrders.length}
                    </span>
                  </div>

                  {/* Cards scroll area */}
                  <div className="flex-1 space-y-3 overflow-y-auto pr-1">
                    {statusOrders.map((ord) => {
                      const priorityTag = {
                        Low: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
                        Medium: 'bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400',
                        High: 'bg-rose-50 text-rose-700 dark:bg-rose-950/20 dark:text-rose-455'
                      };

                      return (
                        <div
                          key={ord.id}
                          onClick={() => handleRowClick(ord)}
                          className="bg-white dark:bg-slate-850 rounded-xl p-3.5 border border-slate-150 dark:border-slate-750 shadow-xs hover:shadow-md transition-all cursor-pointer space-y-3 relative group"
                        >
                          <div className="flex justify-between items-start">
                            <span className="font-mono font-bold text-[10px] text-slate-400">#{ord.id.replace('#', '')}</span>
                            <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded ${priorityTag[ord.priority]}`}>
                              {PRIORITY_LABELS[ord.priority]}
                            </span>
                          </div>

                          <div className="space-y-1 text-left">
                            <h4 className="font-sans font-bold text-xs text-slate-900 dark:text-white leading-tight">{ord.customerName}</h4>
                            <p className="font-sans text-[10px] text-slate-450 dark:text-slate-400 line-clamp-1">{ord.product}</p>
                          </div>

                          <div className="flex justify-between items-center pt-2 border-t border-slate-100 dark:border-slate-800 text-[10px] font-sans font-semibold">
                            <span className="text-indigo-650 dark:text-indigo-400 font-bold">${ord.totalPrice.toLocaleString()}</span>
                            <span className="text-slate-400 flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {ord.estDeliveryDate}
                            </span>
                          </div>

                          {/* Quick Shift Arrows on Kanban Card */}
                          <div className="absolute top-1 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleMoveKanbanStatus(ord.id, ord.status, 'backward');
                              }}
                              className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded text-slate-400 hover:text-slate-800 transition-colors cursor-pointer"
                              disabled={status === 'New'}
                            >
                              <ArrowLeft className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleMoveKanbanStatus(ord.id, ord.status, 'forward');
                              }}
                              className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded text-slate-400 hover:text-slate-800 transition-colors cursor-pointer"
                              disabled={status === 'Cancelled'}
                            >
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })}

                    {statusOrders.length === 0 && (
                      <div className="text-center py-8 text-slate-350 dark:text-slate-500 font-sans text-[10px] font-semibold">
                        Sütun Boş
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Flyout Side Detail Drawer */}
      {selectedOrd && (
        <>
          <div 
            onClick={() => setSelectedOrd(null)}
            className="fixed inset-0 bg-slate-950/20 backdrop-blur-xs z-45 transition-opacity"
          ></div>

          <div 
            id="detailPanel"
            className="fixed top-0 right-0 h-full w-[400px] bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl z-50 flex flex-col transform translate-x-0 transition-transform duration-300 text-left"
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-150 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/40">
              <div>
                <span className="font-mono text-xs font-bold text-slate-400">Sipariş ID</span>
                <h3 className="font-sans font-bold text-lg text-slate-900 dark:text-white mt-0.5">{selectedOrd.id}</h3>
              </div>
              <button 
                onClick={() => setSelectedOrd(null)}
                className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-850 rounded-full text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable details */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Status details */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-750 text-center font-sans">
                <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold ${
                  selectedOrd.status === 'Completed' 
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20' 
                    : selectedOrd.status === 'Cancelled'
                      ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/20'
                      : 'bg-blue-50 text-blue-755 dark:bg-blue-950/20'
                }`}>
                  Sipariş Aşaması: {STATUS_LABELS[selectedOrd.status]}
                </span>
              </div>

              {/* Order Details Brief */}
              <div className="space-y-4 text-xs font-sans">
                <h4 className="font-bold text-slate-400 uppercase tracking-widest">Sipariş Özeti</h4>
                <div className="p-4 bg-slate-50/50 dark:bg-slate-800/20 rounded-2xl border border-slate-200 dark:border-slate-750 space-y-3 leading-relaxed">
                  <div>
                    <span className="font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider block text-[9px]">Alıcı Müşteri</span>
                    <p className="font-semibold text-slate-800 dark:text-slate-200">{selectedOrd.customerName} ({selectedOrd.email})</p>
                  </div>
                  <div>
                    <span className="font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider block text-[9px]">Ürün / Hizmet Açıklaması</span>
                    <p className="font-semibold text-slate-800 dark:text-slate-200">{selectedOrd.product} ({selectedOrd.quantity} kalem)</p>
                  </div>
                  <div>
                    <span className="font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider block text-[9px]">Net Tutar</span>
                    <p className="font-bold text-indigo-650 text-sm">${selectedOrd.totalPrice.toLocaleString()}</p>
                  </div>
                  <div>
                    <span className="font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider block text-[9px]">Operasyonel Detaylar</span>
                    <p className="font-semibold text-slate-600 dark:text-slate-455 mt-0.5">{selectedOrd.description}</p>
                  </div>
                </div>
              </div>

              {/* Operational Timeline Progress (Automated time records) */}
              <div className="space-y-4">
                <h4 className="font-sans font-bold text-xs text-slate-400 uppercase tracking-widest">Sipariş Süreç Gelişimi</h4>
                
                <div className="relative pl-6 space-y-4 border-l-2 border-slate-100 dark:border-slate-800">
                  {/* Completed Stage */}
                  <div className="relative">
                    <span className={`absolute -left-[30px] w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center text-[9px] font-bold ${
                      selectedOrd.status === 'Completed' ? 'bg-emerald-500 border-white text-white shadow-xs' : 'bg-white border-slate-300 text-slate-400'
                    }`}>
                      {selectedOrd.status === 'Completed' ? '✓' : '4'}
                    </span>
                    <p className={`font-sans text-xs font-bold ${selectedOrd.status === 'Completed' ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>Sipariş Tamamlandı</p>
                    <p className="text-[9px] text-slate-450">Ürünler teslim edildi ve süreç kapatıldı.</p>
                  </div>

                  {/* Transit Stage */}
                  <div className="relative">
                    <span className={`absolute -left-[30px] w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center text-[9px] font-bold ${
                      ['Shipped', 'Delivered', 'Completed'].includes(selectedOrd.status) ? 'bg-indigo-600 border-white text-white shadow-xs' : 'bg-white border-slate-300 text-slate-400'
                    }`}>
                      {['Shipped', 'Delivered', 'Completed'].includes(selectedOrd.status) ? '✓' : '3'}
                    </span>
                    <p className={`font-sans text-xs font-bold ${['Shipped', 'Delivered', 'Completed'].includes(selectedOrd.status) ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>Sevkiyat Gönderildi</p>
                    <p className="text-[9px] text-slate-450">Atanan sürücü teslimat rotasına çıktı.</p>
                  </div>

                  {/* Preparing Stage */}
                  <div className="relative">
                    <span className={`absolute -left-[30px] w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center text-[9px] font-bold ${
                      ['Preparing', 'Ready', 'Shipped', 'Delivered', 'Completed'].includes(selectedOrd.status) ? 'bg-indigo-600 border-white text-white shadow-xs' : 'bg-white border-slate-300 text-slate-400'
                    }`}>
                      {['Preparing', 'Ready', 'Shipped', 'Delivered', 'Completed'].includes(selectedOrd.status) ? '✓' : '2'}
                    </span>
                    <p className={`font-sans text-xs font-bold ${['Preparing', 'Ready', 'Shipped', 'Delivered', 'Completed'].includes(selectedOrd.status) ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>Operasyonda Paketleme</p>
                    <p className="text-[9px] text-slate-450">Barkodlar, etiketler ve paketlerin tasnifi hazırlanıyor.</p>
                  </div>

                  {/* Created Stage */}
                  <div className="relative">
                    <span className="absolute -left-[30px] w-4.5 h-4.5 rounded-full border-2 bg-indigo-600 border-white text-white shadow-xs flex items-center justify-center text-[9px] font-bold">
                      ✓
                    </span>
                    <p className="font-sans text-xs font-bold text-slate-900 dark:text-white">Sipariş Kaydedildi</p>
                    <p className="text-[9px] text-slate-455">Sipariş {selectedOrd.date} tarihinde oluşturuldu.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions Footer */}
            <div className="p-6 border-t border-slate-150 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 flex flex-col gap-2">
              {selectedOrd.status !== 'Completed' && selectedOrd.status !== 'Cancelled' && (
                <button 
                  onClick={() => handleFulfillOrder(selectedOrd)}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-sans font-bold text-xs shadow-md shadow-indigo-100 dark:shadow-none transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Siparişi Tamamla</span>
                </button>
              )}

              {/* Status workflow selector */}
              <div className="grid grid-cols-2 gap-2 mt-1">
                <select
                  value={selectedOrd.status}
                  onChange={(e) => handleStatusTransition(e.target.value as any)}
                  className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg font-sans text-xs font-semibold py-2 px-3 focus:outline-none cursor-pointer text-slate-700 dark:text-slate-200"
                >
                  {kanbanStatuses.map(s => (
                    <option key={s} value={s}>{STATUS_LABELS[s as keyof typeof STATUS_LABELS]}</option>
                  ))}
                </select>

                <button 
                  onClick={() => handlePrintInvoice(selectedOrd.id)}
                  className="py-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-650 dark:text-slate-350 rounded-lg font-sans font-bold text-xs transition-colors cursor-pointer bg-white"
                >
                  Faturayı Yazdır
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
