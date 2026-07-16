import React, { useState } from 'react';
import { 
  CreditCard, 
  Trash2, 
  X, 
  Plus, 
  Printer, 
  AlertCircle,
  FileDown,
  Clock,
  Building,
  Wallet,
  Coins,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  DollarSign
} from 'lucide-react';
import { Payment } from '../types';

interface PaymentsViewProps {
  payments: Payment[];
  onDeletePayment: (id: string) => void;
  onUpdatePaymentStatus: (id: string, status: Payment['status']) => void;
  onRecordPaymentDetails: (id: string, amount: number) => void;
  onAddNewClick: () => void;
  searchTerm: string;
  showAlert: (message: string, type?: 'info' | 'success' | 'warning' | 'danger', title?: string) => void;
}

const STATUS_LABELS = {
  Paid: 'Ödendi',
  Partial: 'Kısmi Ödeme',
  Pending: 'Bekliyor',
  Overdue: 'Gecikmiş'
};

const METHOD_LABELS = {
  Card: 'Kredi Kartı',
  Bank: 'Havale/EFT',
  Cash: 'Nakit'
};

export default function PaymentsView({
  payments,
  onDeletePayment,
  onUpdatePaymentStatus,
  onRecordPaymentDetails,
  onAddNewClick,
  searchTerm,
  showAlert
}: PaymentsViewProps) {
  const [activeTab, setActiveTab] = useState<'All' | Payment['status']>('All');
  const [selectedPay, setSelectedPay] = useState<Payment | null>(null);

  // Partial Payment dialog state
  const [showRecordModal, setShowRecordModal] = useState(false);
  const [recordAmount, setRecordAmount] = useState('');

  // Metrics
  const totalCount = payments.length;
  const totalVolume = payments.reduce((sum, p) => sum + p.amount, 0);
  const totalPaidSum = payments.reduce((sum, p) => sum + p.paidAmount, 0);
  const outstandingSum = payments.reduce((sum, p) => sum + p.remainingAmount, 0);

  // Filter listings
  const filteredPayments = payments.filter(p => {
    const matchesSearch = 
      p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.method.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = 
      activeTab === 'All' ? true : p.status === activeTab;

    return matchesSearch && matchesStatus;
  });

  const handleRowClick = (pay: Payment) => {
    setSelectedPay(pay);
  };

  const handleStatusTransition = (status: Payment['status']) => {
    if (!selectedPay) return;
    onUpdatePaymentStatus(selectedPay.id, status);
    
    // Update local drawer state view
    setSelectedPay({
      ...selectedPay,
      status
    });
  };

  const handleApplyPaymentAmount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPay || !recordAmount) return;
    const paymentVal = parseFloat(recordAmount);

    if (isNaN(paymentVal) || paymentVal <= 0) {
      showAlert("Lütfen geçerli bir ödeme miktarı girin.", "warning", "Geçersiz Tutar");
      return;
    }

    onRecordPaymentDetails(selectedPay.id, paymentVal);

    // Sync drawer details
    const newPaid = Math.min(selectedPay.amount, selectedPay.paidAmount + paymentVal);
    const remaining = selectedPay.amount - newPaid;
    const newStatus: Payment['status'] = remaining === 0 ? 'Paid' : newPaid > 0 ? 'Partial' : 'Pending';

    setSelectedPay({
      ...selectedPay,
      paidAmount: newPaid,
      remainingAmount: remaining,
      status: newStatus
    });

    setRecordAmount('');
    setShowRecordModal(false);
  };

  const handlePrintReceipt = (id: string) => {
    showAlert(`${id} numaralı işlem için ödeme makbuzu hazırlanıyor. Yazdırma penceresi açılıyor...`, 'success', 'Makbuz Yazdırıldı');
    window.print();
  };

  const exportPaymentsCSV = () => {
    const headers = ['Islem ID', 'Musteri', 'E-posta', 'Fatura Tutari', 'Odenen Tutar', 'Kalan Bakiye', 'Tarih', 'Vade Tarihi', 'Yontem', 'Durum'];
    const rows = payments.map(p => [p.id, p.customerName, p.email, p.amount, p.paidAmount, p.remainingAmount, p.date, p.dueDate, p.method, p.status]);
    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.map(val => `"${val}"`).join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "orderflow_odemeler.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="relative text-slate-800 dark:text-slate-100">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="text-left">
            <h2 className="font-sans font-bold text-2xl text-slate-900 dark:text-white leading-tight">Ödemeler ve Kasa</h2>
            <p className="font-sans text-sm text-slate-500">Satış cari hesaplarını, fatura tahsilatlarını ve ödeme makbuzlarını inceleyin.</p>
          </div>
          <div className="flex items-center gap-3">
            <button 
              id="btn-export-payments"
              onClick={exportPaymentsCSV}
              className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-slate-750 rounded-xl text-slate-700 dark:text-slate-200 font-sans font-semibold text-xs shadow-xs transition-colors cursor-pointer"
            >
              <FileDown className="w-4 h-4 text-slate-500" />
              <span>CSV Dışa Aktar</span>
            </button>
            <button 
              id="btn-add-payment-view"
              onClick={onAddNewClick}
              className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-sans font-semibold text-xs shadow-sm shadow-indigo-100 dark:shadow-none transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Ödeme Kaydet</span>
            </button>
          </div>
        </div>

        {/* Stats Summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
            <div className="text-left">
              <p className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Toplam Tutar</p>
              <span className="font-sans font-bold text-xl text-slate-900 dark:text-white">${totalVolume.toLocaleString()}</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-900/25 flex items-center justify-center text-indigo-600">
              <Coins className="w-4 h-4" />
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
            <div className="text-left">
              <p className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Tahsil Edilen Tutar</p>
              <span className="font-sans font-bold text-xl text-emerald-650">${totalPaidSum.toLocaleString()}</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-emerald-50 dark:bg-emerald-900/25 flex items-center justify-center text-emerald-600">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
            <div className="text-left">
              <p className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Bekleyen Alacaklar</p>
              <span className="font-sans font-bold text-xl text-rose-650">${outstandingSum.toLocaleString()}</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-rose-50 dark:bg-rose-900/25 flex items-center justify-center text-rose-600">
              <Clock className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* List Card Container */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="px-6 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850 flex justify-between items-center">
            <div className="flex gap-4 overflow-x-auto scrollbar-hide">
              {(['All', 'Paid', 'Partial', 'Pending', 'Overdue'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`font-sans font-bold text-xs pb-1 border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                    activeTab === tab 
                      ? 'text-indigo-600 border-indigo-600' 
                      : 'text-slate-500 border-transparent hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab === 'All' ? 'Tüm İşlemler' : STATUS_LABELS[tab]}
                </button>
              ))}
            </div>
            <div className="text-xs font-semibold text-slate-400">
              {filteredPayments.length} işlem denetlendi
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/40 dark:bg-slate-800/10 border-b border-slate-150 dark:border-slate-800 text-slate-450">
                  <th className="px-6 py-3 font-sans font-bold text-xs uppercase tracking-wider">İşlem ID</th>
                  <th className="px-6 py-3 font-sans font-bold text-xs uppercase tracking-wider">Müşteri / Firma</th>
                  <th className="px-6 py-3 font-sans font-bold text-xs uppercase tracking-wider">Sipariş ID</th>
                  <th className="px-6 py-3 font-sans font-bold text-xs uppercase tracking-wider">Fatura Tutarı</th>
                  <th className="px-6 py-3 font-sans font-bold text-xs uppercase tracking-wider">Ödenen Tutar</th>
                  <th className="px-6 py-3 font-sans font-bold text-xs uppercase tracking-wider">Kalan Bakiye</th>
                  <th className="px-6 py-3 font-sans font-bold text-xs uppercase tracking-wider">Vade Tarihi</th>
                  <th className="px-6 py-3 font-sans font-bold text-xs uppercase tracking-wider">Yöntem</th>
                  <th className="px-6 py-3 font-sans font-bold text-xs uppercase tracking-wider">Durum</th>
                  <th className="px-6 py-3 font-sans font-bold text-xs uppercase tracking-wider text-right">İşlemler</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-sans text-xs">
                {filteredPayments.map((pay) => (
                  <tr 
                    key={pay.id} 
                    onClick={() => handleRowClick(pay)}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group cursor-pointer"
                  >
                    <td className="px-6 py-4 font-mono font-bold text-indigo-650 dark:text-indigo-400">{pay.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-900/20 text-indigo-650 dark:text-indigo-400 font-sans font-bold text-xs flex items-center justify-center">
                          {pay.customerInitials}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-650 transition-colors">{pay.customerName}</p>
                          <p className="text-[10px] text-slate-400">{pay.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-[10px] text-slate-500 dark:text-slate-400 font-bold">{pay.orderId}</td>
                    <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">${pay.amount.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                    <td className="px-6 py-4 font-semibold text-emerald-650">${pay.paidAmount.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                    <td className="px-6 py-4 font-semibold text-rose-500">${pay.remainingAmount.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400 font-medium">{pay.dueDate}</td>
                    <td className="px-6 py-4 font-mono text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold">{METHOD_LABELS[pay.method]}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        pay.status === 'Paid' 
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-450' 
                          : pay.status === 'Partial'
                            ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-450'
                            : pay.status === 'Pending'
                              ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-450'
                              : 'bg-rose-50 text-rose-700 dark:bg-rose-950/20 dark:text-rose-450'
                      }`}>
                        {STATUS_LABELS[pay.status]}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        {pay.status !== 'Paid' && (
                          <button 
                            onClick={() => {
                              setSelectedPay(pay);
                              setShowRecordModal(true);
                            }}
                            className="p-1.5 text-slate-500 hover:text-emerald-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                            title="Ödeme Tahsil Et"
                          >
                            <DollarSign className="w-4 h-4" />
                          </button>
                        )}
                        <button 
                          onClick={() => handlePrintReceipt(pay.id)}
                          className="p-1.5 text-slate-500 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                          title="Makbuz Yazdır"
                        >
                          <Printer className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => {
                            if (confirm(`${pay.id} numaralı ödeme kaydını silmek istediğinizden emin misiniz?`)) {
                              onDeletePayment(pay.id);
                              if (selectedPay?.id === pay.id) setSelectedPay(null);
                            }
                          }}
                          className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg transition-colors cursor-pointer"
                          title="Kaydı Sil"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredPayments.length === 0 && (
                  <tr>
                    <td colSpan={10} className="px-6 py-12 text-center text-slate-400">
                      <AlertCircle className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                      <p className="font-sans font-medium text-sm">İşlem kaydı bulunamadı.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="px-6 py-4 bg-slate-50/60 dark:bg-slate-850 flex justify-between items-center border-t border-slate-150 dark:border-slate-800">
            <p className="font-sans text-xs font-semibold text-slate-400">
              {totalCount} işlem arasından 1 - {filteredPayments.length} arası gösteriliyor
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

      {/* Flyout Side Detail Panel / Drawer */}
      {selectedPay && (
        <>
          <div 
            onClick={() => setSelectedPay(null)}
            className="fixed inset-0 bg-slate-950/20 backdrop-blur-xs z-45 transition-opacity"
          ></div>

          <div 
            id="detailPanel"
            className="fixed top-0 right-0 h-full w-[400px] bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl z-50 flex flex-col transform translate-x-0 transition-transform duration-300 text-left"
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-150 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/40">
              <div>
                <span className="font-sans font-bold text-[10px] text-slate-400 uppercase tracking-widest block">Ödeme İşlemi Detayları</span>
                <h3 className="font-sans font-bold text-lg text-slate-900 dark:text-white mt-0.5">{selectedPay.id}</h3>
              </div>
              <button 
                onClick={() => setSelectedPay(null)}
                className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-855 rounded-full text-slate-400 hover:text-slate-250 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable details */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Status details */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-750 text-center font-sans">
                <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold ${
                  selectedPay.status === 'Paid' 
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20' 
                    : selectedPay.status === 'Partial'
                      ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/20'
                      : 'bg-rose-50 text-rose-700 dark:bg-rose-950/20'
                }`}>
                  Fatura Durumu: {STATUS_LABELS[selectedPay.status]}
                </span>
              </div>

              {/* Balances details */}
              <div className="p-4 bg-slate-50/50 dark:bg-slate-800/20 rounded-2xl border border-slate-200 dark:border-slate-750 font-sans text-xs space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-slate-500 uppercase tracking-wider text-[9px]">Toplam Fatura Tutarı</span>
                  <span className="font-bold text-slate-900 dark:text-white text-sm">${selectedPay.amount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-emerald-650 font-bold border-t border-slate-100 dark:border-slate-800 pt-2">
                  <span className="uppercase tracking-wider text-[9px]">Tahsil Edilen / Ödenen Tutar</span>
                  <span>${selectedPay.paidAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-rose-500 font-bold border-t border-slate-100 dark:border-slate-800 pt-2">
                  <span className="uppercase tracking-wider text-[9px]">Kalan Alacak Bakiyesi</span>
                  <span>${selectedPay.remainingAmount.toLocaleString()}</span>
                </div>
              </div>

              {/* Client specifications */}
              <div className="space-y-4 text-xs font-sans">
                <h4 className="font-bold text-slate-400 uppercase tracking-widest">Müşteri Fatura Detayları</h4>
                <div className="p-4 bg-slate-50/50 dark:bg-slate-800/20 rounded-2xl border border-slate-200 dark:border-slate-750 space-y-2">
                  <p className="font-bold text-slate-800 dark:text-slate-100">{selectedPay.customerName}</p>
                  <p className="text-slate-500 dark:text-slate-400">{selectedPay.email}</p>
                  <p className="text-slate-500 dark:text-slate-400">Sipariş Ref: <strong>{selectedPay.orderId}</strong></p>
                  <p className="text-slate-500 dark:text-slate-400">Vade Tarihi: <strong>{selectedPay.dueDate}</strong></p>
                </div>
              </div>
            </div>

            {/* Actions Footer */}
            <div className="p-6 border-t border-slate-150 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 flex flex-col gap-2">
              {selectedPay.status !== 'Paid' && (
                <button 
                  onClick={() => {
                    setRecordAmount(selectedPay.remainingAmount.toString());
                    setShowRecordModal(true);
                  }}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-sans font-bold text-xs shadow-md shadow-indigo-100 dark:shadow-none transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <DollarSign className="w-4 h-4" />
                  <span>Ödemeyi Tahsil Et / Kaydet</span>
                </button>
              )}

              <button 
                onClick={() => handlePrintReceipt(selectedPay.id)}
                className="w-full py-2.5 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-750 text-slate-700 dark:text-slate-200 rounded-xl font-sans font-bold text-xs shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Printer className="w-4 h-4" />
                <span>Makbuz Yazdır</span>
              </button>
            </div>
          </div>
        </>
      )}

      {/* RECORD PAYMENT ACTION MODAL */}
      {showRecordModal && selectedPay && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4 transition-all">
          <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-sm shadow-2xl p-6 space-y-4 relative border border-slate-150 dark:border-slate-800 text-left">
            <h3 className="font-sans font-bold text-base text-slate-900 dark:text-white">Ödeme Tahsilatını Kaydet</h3>
            <p className="font-sans text-xs text-slate-500">Kalan bakiye üzerinden tahsilat girişi yapın. Cari bakiye anında güncellenecektir.</p>

            <form onSubmit={handleApplyPaymentAmount} className="space-y-4 text-xs font-sans">
              <div>
                <label className="block font-bold text-slate-500 uppercase tracking-wider mb-1">Kalan Bakiye: ${selectedPay.remainingAmount.toLocaleString()}</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-400">$</span>
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    max={selectedPay.remainingAmount}
                    required
                    value={recordAmount}
                    onChange={(e) => setRecordAmount(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 pl-7 pr-3 py-2 rounded-lg text-xs outline-none focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowRecordModal(false)}
                  className="flex-1 py-2 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-355 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg font-bold bg-white"
                >
                  İptal Et
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold shadow-md shadow-emerald-100 dark:shadow-none cursor-pointer"
                >
                  Tahsilatı Uygula
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
