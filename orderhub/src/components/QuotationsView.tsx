import { useState } from 'react';
import { 
  FileText, 
  Trash2, 
  Send, 
  X, 
  Plus, 
  Printer, 
  AlertCircle,
  Clock,
  CheckCircle,
  XCircle,
  ChevronLeft,
  ChevronRight,
  ShoppingBag
} from 'lucide-react';
import { Quotation } from '../types';

interface QuotationsViewProps {
  quotations: Quotation[];
  onDeleteQuotation: (id: string) => void;
  onUpdateQuotationStatus: (id: string, status: Quotation['status'], reason?: string) => void;
  onConvertQuotation: (id: string) => void;
  onAddNewClick: () => void;
  searchTerm: string;
  showAlert: (message: string, type?: 'info' | 'success' | 'warning' | 'danger', title?: string) => void;
}

const STATUS_LABELS = {
  Draft: 'Taslak',
  'Waiting Approval': 'Onay Bekliyor',
  Approved: 'Onaylandı',
  Rejected: 'Reddedildi',
  Expired: 'Süresi Dolan'
};

export default function QuotationsView({
  quotations,
  onDeleteQuotation,
  onUpdateQuotationStatus,
  onConvertQuotation,
  onAddNewClick,
  searchTerm,
  showAlert
}: QuotationsViewProps) {
  const [activeTab, setActiveTab] = useState<'All' | 'Draft' | 'Waiting Approval' | 'Approved' | 'Rejected' | 'Expired'>('All');
  const [selectedQuo, setSelectedQuo] = useState<Quotation | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  
  // Invoice print preview modal state
  const [showPrintInvoiceModal, setShowPrintInvoiceModal] = useState(false);

  // Metrics
  const totalCount = quotations.length;
  const pendingCount = quotations.filter(q => q.status === 'Waiting Approval').length;
  const approvedSum = quotations.filter(q => q.status === 'Approved').reduce((sum, q) => sum + q.amount, 0);
  const conversionRate = totalCount > 0 
    ? Math.round((quotations.filter(q => q.status === 'Approved').length / totalCount) * 100) 
    : 0;

  // Filter listings
  const filteredQuotations = quotations.filter(q => {
    const matchesSearch = 
      q.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = 
      activeTab === 'All' ? true : q.status === activeTab;

    return matchesSearch && matchesStatus;
  });

  const handleRowClick = (quo: Quotation) => {
    setSelectedQuo(quo);
    setRejectionReason(quo.reason || '');
  };

  const handleStatusTransition = (status: Quotation['status']) => {
    if (!selectedQuo) return;
    const finalReason = status === 'Rejected' ? (rejectionReason || 'Fiyat teklifi müşteri bütçesini aşıyor.') : undefined;
    onUpdateQuotationStatus(selectedQuo.id, status, finalReason);
    
    // Update local drawer state view
    setSelectedQuo({
      ...selectedQuo,
      status,
      reason: finalReason
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSendEmail = (quo: Quotation) => {
    showAlert(`E-posta taslağı açılıyor... \nAlıcı: ${quo.email}\nKonu: Teklif Belgesi ${quo.id}\nİçerik: Sayın ${quo.customerName}, sizin için hazırladığımız ${quo.amount.toLocaleString()} $ tutarındaki teklif ekte bilgilerinize sunulmuştur.`, 'info', 'E-posta Taslağı Oluşturuldu');
    window.location.href = `mailto:${quo.email}?subject=Teklif%20Belgesi%20${quo.id}&body=Sayin%20${quo.customerName},%20Lutfen%20ekli%20dosyadaki%20is%20teklifimizi%20inceleyin.`;
  };

  return (
    <div className="relative text-slate-800 dark:text-slate-100">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="text-left">
            <h2 className="font-sans font-bold text-2xl text-slate-900 dark:text-white leading-tight">Teklifler</h2>
            <p className="font-sans text-sm text-slate-500">Müşteriler için teklifler oluşturun, onay süreçlerini yönetin ve siparişe dönüştürün.</p>
          </div>
          <div className="flex items-center gap-3">
            <button 
              id="btn-add-quotation-view"
              onClick={onAddNewClick}
              className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-sans font-semibold text-xs shadow-sm shadow-indigo-100 dark:shadow-none transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Teklif Oluştur</span>
            </button>
          </div>
        </div>

        {/* Stats Summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs text-left">
            <p className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Toplam Teklif</p>
            <span className="font-sans font-bold text-xl text-slate-900 dark:text-white">{totalCount}</span>
          </div>
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs text-left">
            <p className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">İnceleme Bekleyen</p>
            <span className="font-sans font-bold text-xl text-amber-600">{pendingCount}</span>
          </div>
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs text-left">
            <p className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Onaylanan Sözleşmeler</p>
            <span className="font-sans font-bold text-xl text-emerald-650">${approvedSum.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
          </div>
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs text-left">
            <p className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Dönüşüm Oranı</p>
            <span className="font-sans font-bold text-xl text-indigo-600 dark:text-indigo-400">{conversionRate}%</span>
          </div>
        </div>

        {/* List Card Container */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="px-6 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850 flex justify-between items-center">
            <div className="flex gap-4 overflow-x-auto scrollbar-hide">
              {(['All', 'Draft', 'Waiting Approval', 'Approved', 'Rejected', 'Expired'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`font-sans font-bold text-xs pb-1 border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                    activeTab === tab 
                      ? 'text-indigo-600 border-indigo-600' 
                      : 'text-slate-500 border-transparent hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab === 'All' ? 'Tüm Teklifler' : STATUS_LABELS[tab]}
                </button>
              ))}
            </div>
            <div className="text-xs font-semibold text-slate-400">
              {filteredQuotations.length} teklif listelendi
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/40 dark:bg-slate-800/10 border-b border-slate-150 dark:border-slate-800 text-slate-405">
                  <th className="px-6 py-3 font-sans font-bold text-xs uppercase tracking-wider">Teklif ID</th>
                  <th className="px-6 py-3 font-sans font-bold text-xs uppercase tracking-wider">Müşteri / Firma</th>
                  <th className="px-6 py-3 font-sans font-bold text-xs uppercase tracking-wider">Oluşturulma Tarihi</th>
                  <th className="px-6 py-3 font-sans font-bold text-xs uppercase tracking-wider">Geçerlilik Tarihi</th>
                  <th className="px-6 py-3 font-sans font-bold text-xs uppercase tracking-wider">Tutar</th>
                  <th className="px-6 py-3 font-sans font-bold text-xs uppercase tracking-wider">Durum</th>
                  <th className="px-6 py-3 font-sans font-bold text-xs uppercase tracking-wider text-right">İşlemler</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-sans text-xs">
                {filteredQuotations.map((quo) => (
                  <tr 
                    key={quo.id} 
                    onClick={() => handleRowClick(quo)}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group cursor-pointer"
                  >
                    <td className="px-6 py-4 font-bold text-indigo-600 dark:text-indigo-400">{quo.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 font-sans font-bold text-xs flex items-center justify-center">
                          {quo.customerInitials}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-650 transition-colors">{quo.customerName}</p>
                          <p className="text-[10px] text-slate-400">{quo.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400 font-medium">{quo.date}</td>
                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400 font-medium">{quo.validUntil}</td>
                    <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">${quo.amount.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        quo.status === 'Approved' 
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-450' 
                          : quo.status === 'Waiting Approval'
                            ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-450'
                            : quo.status === 'Draft'
                              ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-450'
                              : 'bg-rose-50 text-rose-700 dark:bg-rose-950/20 dark:text-rose-455'
                      }`}>
                        {STATUS_LABELS[quo.status]}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        {quo.status === 'Approved' && (
                          <button 
                            onClick={() => {
                              if (confirm(`${quo.id} numaralı teklifi aktif bir müşteri siparişine dönüştürmek istiyor musunuz?`)) {
                                onConvertQuotation(quo.id);
                                setSelectedQuo(null);
                              }
                            }}
                            className="p-1.5 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/20 rounded-lg transition-colors cursor-pointer"
                            title="Siparişe Dönüştür"
                          >
                            <ShoppingBag className="w-4 h-4" />
                          </button>
                        )}
                        <button 
                          onClick={() => handleSendEmail(quo)}
                          className="p-1.5 text-slate-500 hover:text-indigo-650 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                          title="E-postayla Gönder"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => {
                            setSelectedQuo(quo);
                            setShowPrintInvoiceModal(true);
                          }}
                          className="p-1.5 text-slate-500 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                          title="Faturayı Yazdır / Görüntüle"
                        >
                          <Printer className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => {
                            if (confirm(`${quo.id} numaralı teklifi silmek istediğinizden emin misiniz?`)) {
                              onDeleteQuotation(quo.id);
                              if (selectedQuo?.id === quo.id) setSelectedQuo(null);
                            }
                          }}
                          className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg transition-colors cursor-pointer"
                          title="Teklifi Sil"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredQuotations.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-slate-400">
                      <AlertCircle className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                      <p className="font-sans font-medium text-sm">Kriterlere uygun teklif bulunamadı.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="px-6 py-4 bg-slate-50/60 dark:bg-slate-850 flex justify-between items-center border-t border-slate-150 dark:border-slate-800">
            <p className="font-sans text-xs font-semibold text-slate-400">
              {totalCount} teklif arasından 1 - {filteredQuotations.length} arası gösteriliyor
            </p>
            <div className="flex items-center gap-1.5">
              <button className="p-1.5 hover:bg-slate-200 border border-slate-200 rounded-lg disabled:opacity-30 cursor-pointer" disabled>
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="px-3.5 py-1 bg-indigo-600 text-white rounded-lg font-sans font-bold text-xs">1</button>
              <button className="p-1.5 hover:bg-slate-200 border border-slate-200 rounded-lg disabled:opacity-30 cursor-pointer" disabled>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Flyout Side Detail Drawer */}
      {selectedQuo && (
        <>
          <div 
            onClick={() => setSelectedQuo(null)}
            className="fixed inset-0 bg-slate-950/20 backdrop-blur-xs z-45 transition-opacity"
          ></div>

          <div 
            id="detailPanel"
            className="fixed top-0 right-0 h-full w-[400px] bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl z-50 flex flex-col transform translate-x-0 transition-transform duration-300 text-left"
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-150 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/40">
              <div>
                <span className="font-sans font-bold text-[10px] text-slate-400 uppercase tracking-widest block">Teklif Detayları</span>
                <h3 className="font-sans font-bold text-lg text-slate-900 dark:text-white mt-0.5">{selectedQuo.id}</h3>
              </div>
              <button 
                onClick={() => setSelectedQuo(null)}
                className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-850 rounded-full text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable details */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Proposal Status info */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-750 text-center font-sans">
                <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold ${
                  selectedQuo.status === 'Approved' 
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20' 
                    : selectedQuo.status === 'Waiting Approval'
                      ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/20'
                      : 'bg-rose-50 text-rose-700 dark:bg-rose-950/20'
                }`}>
                  Durum: {STATUS_LABELS[selectedQuo.status]}
                </span>

                {selectedQuo.status === 'Rejected' && selectedQuo.reason && (
                  <p className="text-[10px] text-rose-500 mt-2.5 leading-relaxed bg-rose-50/50 p-2 rounded-lg font-medium">
                    <strong>Red Nedeni:</strong> {selectedQuo.reason}
                  </p>
                )}
              </div>

              {/* Client Briefing */}
              <div className="space-y-4">
                <h4 className="font-sans font-bold text-xs text-slate-400 uppercase tracking-widest">Müşteri Bilgileri</h4>
                <div className="p-4 bg-slate-50/50 dark:bg-slate-800/20 rounded-2xl border border-slate-250 dark:border-slate-750 font-sans text-xs space-y-2.5">
                  <p className="font-bold text-slate-800 dark:text-slate-100">{selectedQuo.customerName}</p>
                  <p className="text-slate-500 dark:text-slate-400">{selectedQuo.email}</p>
                  <p className="text-slate-450 dark:text-slate-500">Geçerlilik Limiti: {selectedQuo.validUntil}</p>
                </div>
              </div>

              {/* Items Summary list */}
              <div className="space-y-3">
                <h4 className="font-sans font-bold text-xs text-slate-400 uppercase tracking-widest">Teklif Fiyatlandırma Kalemleri</h4>
                <div className="space-y-2">
                  {selectedQuo.items.map((item, idx) => (
                    <div key={idx} className="p-3 bg-slate-50/50 dark:bg-slate-800/40 rounded-xl border border-slate-150 dark:border-slate-750 flex justify-between items-center font-sans text-xs">
                      <div>
                        <p className="font-bold text-slate-850 dark:text-slate-200">{item.productName}</p>
                        <p className="text-[9px] text-slate-400 font-semibold mt-0.5">
                          {item.quantity} adet x ${item.unitPrice} {item.discount > 0 ? `(İndirim: %${item.discount})` : ''}
                        </p>
                      </div>
                      <span className="font-bold text-slate-900 dark:text-white">${item.total.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions Footer */}
            <div className="p-6 border-t border-slate-150 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 flex flex-col gap-2">
              {/* Convert to Order if approved */}
              {selectedQuo.status === 'Approved' && (
                <button 
                  onClick={() => {
                    if (confirm(`${selectedQuo.id} numaralı teklifi aktif bir müşteri siparişine dönüştürmek istiyor musunuz?`)) {
                      onConvertQuotation(selectedQuo.id);
                      setSelectedQuo(null);
                    }
                  }}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-sans font-bold text-xs shadow-md shadow-emerald-100 dark:shadow-none transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Siparişe Dönüştür</span>
                </button>
              )}

              {/* Print Receipt / invoice modal view */}
              <button 
                onClick={() => setShowPrintInvoiceModal(true)}
                className="w-full py-2.5 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-750 text-slate-700 dark:text-slate-200 rounded-xl font-sans font-bold text-xs shadow-xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Printer className="w-4 h-4" />
                <span>PDF Göster / Yazdır</span>
              </button>

              {/* Change/transition status */}
              {selectedQuo.status === 'Waiting Approval' && (
                <div className="flex gap-2 mt-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button 
                    onClick={() => handleStatusTransition('Approved')}
                    className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-sans font-bold text-[10px] transition-colors cursor-pointer"
                  >
                    Onayla
                  </button>
                  <button 
                    onClick={() => {
                      const reason = prompt("Reddetme gerekçesi girin:", "Fiyat teklifi bütçe sınırlarını aşıyor.");
                      if (reason !== null) {
                        setRejectionReason(reason);
                        onUpdateQuotationStatus(selectedQuo.id, 'Rejected', reason);
                        setSelectedQuo({ ...selectedQuo, status: 'Rejected', reason });
                      }
                    }}
                    className="flex-1 py-2 border border-rose-200 hover:bg-rose-50 text-rose-500 rounded-lg font-sans font-bold text-[10px] transition-all cursor-pointer"
                  >
                    Reddet
                  </button>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* PRINT INVOICE MODAL (PDF STYLE PRINT PREVIEW) */}
      {showPrintInvoiceModal && selectedQuo && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4 transition-all print:absolute print:inset-0 print:p-0 print:bg-white print:shadow-none">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl flex flex-col p-8 space-y-6 relative border border-slate-150 print:border-none print:shadow-none text-left">
            {/* Close details */}
            <button 
              onClick={() => setShowPrintInvoiceModal(false)}
              className="p-1.5 absolute top-4 right-4 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-700 print:hidden cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Print Layout Header */}
            <div className="flex justify-between items-start border-b border-slate-200 pb-6">
              <div>
                <h1 className="font-sans font-bold text-2xl text-slate-900 tracking-tight">OrderFlow Teklif Belgesi</h1>
                <p className="font-sans text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">Teklif ID: {selectedQuo.id}</p>
              </div>
              <div className="text-right font-sans text-xs text-slate-500 space-y-1">
                <h2 className="font-bold text-slate-800">OrderFlow Operasyonları A.Ş.</h2>
                <p>100 Innovation District Dr</p>
                <p>Austin, TX 78701</p>
                <p>support@orderflow-operations.com</p>
              </div>
            </div>

            {/* Billing To & Dates */}
            <div className="grid grid-cols-2 gap-6 text-xs font-sans">
              <div className="space-y-1">
                <h3 className="font-bold text-slate-400 uppercase tracking-wider">Teklif Sunulan:</h3>
                <p className="font-bold text-slate-800 text-sm">{selectedQuo.customerName}</p>
                <p className="text-slate-500">{selectedQuo.email}</p>
              </div>
              <div className="space-y-1 text-right">
                <p className="text-slate-500"><strong>Tarih:</strong> {selectedQuo.date}</p>
                <p className="text-slate-500"><strong>Geçerlilik:</strong> {selectedQuo.validUntil}</p>
                <p className="text-slate-500"><strong>Durum:</strong> {STATUS_LABELS[selectedQuo.status]}</p>
              </div>
            </div>

            {/* Printable Items Table */}
            <div className="border border-slate-200 rounded-xl overflow-hidden font-sans text-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 border-b border-slate-200">
                    <th className="px-4 py-2 font-bold">Ürün / Hizmetler</th>
                    <th className="px-4 py-2 text-center font-bold">Adet</th>
                    <th className="px-4 py-2 text-right font-bold">Birim Fiyat</th>
                    <th className="px-4 py-2 text-center font-bold">İndirim</th>
                    <th className="px-4 py-2 text-center font-bold">Vergi (KDV)</th>
                    <th className="px-4 py-2 text-right font-bold">Kalem Toplamı</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {selectedQuo.items.map((item, idx) => (
                    <tr key={idx}>
                      <td className="px-4 py-3 font-semibold text-slate-800">{item.productName}</td>
                      <td className="px-4 py-3 text-center">{item.quantity}</td>
                      <td className="px-4 py-3 text-right">${item.unitPrice.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                      <td className="px-4 py-3 text-center">{item.discount > 0 ? `%${item.discount}` : '-'}</td>
                      <td className="px-4 py-3 text-center">{item.taxRate > 0 ? `%${item.taxRate}` : '-'}</td>
                      <td className="px-4 py-3 text-right font-bold text-slate-900">${item.total.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Printable Totals Calculation Summary */}
            <div className="flex justify-end pt-4 border-t border-slate-200">
              <div className="w-64 space-y-2 text-xs font-sans">
                <div className="flex justify-between font-bold text-slate-800 text-sm">
                  <span>Genel Toplam (KDV Dahil):</span>
                  <span>${selectedQuo.amount.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                </div>
              </div>
            </div>

            {/* Print actions toolbar */}
            <div className="pt-6 border-t border-slate-200 flex justify-end gap-3 print:hidden">
              <button 
                onClick={() => setShowPrintInvoiceModal(false)}
                className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-bold transition-all cursor-pointer bg-white"
              >
                Kapat
              </button>
              <button 
                onClick={handlePrint}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold shadow-md shadow-indigo-100 transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Printer className="w-4 h-4" />
                <span>Yazdır / Kaydet</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
