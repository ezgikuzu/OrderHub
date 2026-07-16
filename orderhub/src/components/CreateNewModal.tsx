import React, { useState } from 'react';
import { X, Users, FileText, ShoppingCart, CreditCard, Truck, Plus, Trash2 } from 'lucide-react';
import { Customer, Quotation, Order, Payment, Shipment, QuotationItem } from '../types';

interface CreateNewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddCustomer: (customer: Customer) => void;
  onAddQuotation: (quotation: Quotation) => void;
  onAddOrder: (order: Order) => void;
  onAddPayment: (payment: Payment) => void;
  onAddShipment: (shipment: Shipment) => void;
  customers: Customer[];
  orders: Order[];
  showAlert: (message: string, type?: 'info' | 'success' | 'warning' | 'danger', title?: string) => void;
}

type EntityType = 'customer' | 'quotation' | 'order' | 'payment' | 'shipment';

export default function CreateNewModal({
  isOpen,
  onClose,
  onAddCustomer,
  onAddQuotation,
  onAddOrder,
  onAddPayment,
  onAddShipment,
  customers,
  orders,
  showAlert
}: CreateNewModalProps) {
  if (!isOpen) return null;

  const [activeForm, setActiveForm] = useState<EntityType>('customer');

  // Customer Form State
  const [custName, setCustName] = useState('');
  const [custCompany, setCustCompany] = useState('');
  const [custEmail, setCustEmail] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custStatus, setCustStatus] = useState<'Active' | 'Inactive'>('Active');
  const [custAddress, setCustAddress] = useState('');
  const [custTaxOffice, setCustTaxOffice] = useState('');
  const [custTaxNumber, setCustTaxNumber] = useState('');
  const [custNotes, setCustNotes] = useState('');

  // Quotation Form State
  const [quotName, setQuotName] = useState('');
  const [quotEmail, setQuotEmail] = useState('');
  const [quotValidUntil, setQuotValidUntil] = useState('');
  const [quotStatus, setQuotStatus] = useState<Quotation['status']>('Draft');
  const [quotItems, setQuotItems] = useState<QuotationItem[]>([
    { productName: 'Kurumsal Lisans', quantity: 1, unitPrice: 5000.00, discount: 0, taxRate: 18, total: 5900.00 }
  ]);

  // Order Form State
  const [ordCustId, setOrdCustId] = useState('');
  const [ordProduct, setOrdProduct] = useState('');
  const [ordQuantity, setOrdQuantity] = useState('1');
  const [ordPrice, setOrdPrice] = useState('');
  const [ordStatus, setOrdStatus] = useState<Order['status']>('New');
  const [ordPriority, setOrdPriority] = useState<Order['priority']>('Medium');
  const [ordEstDelivery, setOrdEstDelivery] = useState('');
  const [ordDesc, setOrdDesc] = useState('');

  // Payment Form State
  const [payOrdId, setPayOrdId] = useState('');
  const [payAmount, setPayAmount] = useState('');
  const [payPaid, setPayPaid] = useState('');
  const [payDueDate, setPayDueDate] = useState('');
  const [payMethod, setPayMethod] = useState<Payment['method']>('Bank');

  // Shipment Form State
  const [shipOrdId, setShipOrdId] = useState('');
  const [shipCarrier, setShipCarrier] = useState<Shipment['carrier']>('FedEx');
  const [shipDestination, setShipDestination] = useState('');
  const [shipOrigin, setShipOrigin] = useState('Merkez Dağıtım Şubesi');
  const [shipDriver, setShipDriver] = useState('');
  const [shipVehicle, setShipVehicle] = useState('');
  const [shipNotes, setShipNotes] = useState('');

  // Helper inside quotation
  const handleAddQuotationItemRow = () => {
    setQuotItems([
      ...quotItems,
      { productName: '', quantity: 1, unitPrice: 0, discount: 0, taxRate: 18, total: 0 }
    ]);
  };

  const handleRemoveQuotationItemRow = (index: number) => {
    if (quotItems.length === 1) return;
    setQuotItems(quotItems.filter((_, idx) => idx !== index));
  };

  const handleUpdateQuotationItem = (index: number, field: keyof QuotationItem, value: any) => {
    const updated = quotItems.map((item, idx) => {
      if (idx === index) {
        const temp = { ...item, [field]: value };
        // Recalculate row total
        const subtotal = temp.quantity * temp.unitPrice;
        const discountAmt = subtotal * (temp.discount / 100);
        const taxAmt = (subtotal - discountAmt) * (temp.taxRate / 100);
        temp.total = parseFloat((subtotal - discountAmt + taxAmt).toFixed(2));
        return temp;
      }
      return item;
    });
    setQuotItems(updated);
  };

  const calculateQuotationTotal = () => {
    return parseFloat(quotItems.reduce((sum, item) => sum + item.total, 0).toFixed(2));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const currentDateString = new Date().toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });

    if (activeForm === 'customer') {
      if (!custName || !custCompany || !custEmail) {
        showAlert('Lütfen Müşteri Adı, Şirket ve E-posta alanlarını doldurun.', 'warning', 'Doğrulama Hatası');
        return;
      }
      const newCustomer: Customer = {
        id: `#CUS-${Math.floor(1000 + Math.random() * 9000)}`,
        name: custName,
        company: custCompany,
        email: custEmail,
        phone: custPhone || '+90 (555) 000 0000',
        status: custStatus,
        avatar: `https://images.unsplash.com/photo-${['1494790108377-be9c29b29330', '1535713875002-d1d0cf377fde', '1570295999919-56ceb5ecca61', '1438761681033-6461ffad8d80'][Math.floor(Math.random() * 4)]}?auto=format&fit=crop&w=150&h=150`,
        address: custAddress || 'Belirtilmedi',
        taxOffice: custTaxOffice || 'Belirtilmedi',
        taxNumber: custTaxNumber || 'Belirtilmedi',
        createdAt: currentDateString,
        recentActivity: [
          { description: 'Müşteri profili OrderFlow sistemine kaydedildi', time: 'Şimdi', isPrimary: true }
        ]
      };
      if (custNotes) {
        newCustomer.recentActivity.push({ description: `Profil Notu: ${custNotes}`, time: 'Şimdi', isPrimary: false });
      }
      onAddCustomer(newCustomer);
      // Reset
      setCustName(''); setCustCompany(''); setCustEmail(''); setCustPhone(''); setCustAddress('');
      setCustTaxOffice(''); setCustTaxNumber(''); setCustNotes('');
    } 
    
    else if (activeForm === 'quotation') {
      if (!quotName) {
        showAlert('Lütfen bir müşteri belirtin.', 'warning', 'Doğrulama Hatası');
        return;
      }
      const initials = quotName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
      const qAmount = calculateQuotationTotal();

      const newQuotation: Quotation = {
        id: `QT-${Math.floor(8000 + Math.random() * 2000)}`,
        customerName: quotName,
        customerInitials: initials || 'N/A',
        email: quotEmail || 'contact@client.com',
        date: currentDateString,
        amount: qAmount,
        status: quotStatus,
        validUntil: quotValidUntil ? new Date(quotValidUntil).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' }) : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' }),
        items: quotItems
      };
      onAddQuotation(newQuotation);
      setQuotName(''); setQuotEmail(''); setQuotValidUntil('');
      setQuotItems([{ productName: 'Kurumsal Lisans', quantity: 1, unitPrice: 5000.00, discount: 0, taxRate: 18, total: 5900.00 }]);
    } 
    
    else if (activeForm === 'order') {
      const selectedCustomer = customers.find(c => c.id === ordCustId);
      if (!selectedCustomer) {
        showAlert('Lütfen geçerli bir müşteri seçin.', 'warning', 'Doğrulama Hatası');
        return;
      }

      const ordId = `#ORD-${Math.floor(8000 + Math.random() * 2000)}`;
      const newOrder: Order = {
        id: ordId,
        customerName: selectedCustomer.name,
        customerInitials: selectedCustomer.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'N/A',
        email: selectedCustomer.email,
        product: ordProduct || 'Kurumsal Lisans',
        quantity: parseInt(ordQuantity) || 1,
        totalPrice: parseFloat(ordPrice) || 0,
        status: ordStatus,
        priority: ordPriority,
        date: currentDateString,
        estDeliveryDate: ordEstDelivery ? new Date(ordEstDelivery).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' }) : new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' }),
        description: ordDesc || 'Sipariş açıklaması girilmedi.'
      };
      onAddOrder(newOrder);
      setOrdCustId(''); setOrdPrice(''); setOrdDesc(''); setOrdProduct('');
    } 
    
    else if (activeForm === 'payment') {
      const activeOrder = orders.find(o => o.id === payOrdId);
      if (!activeOrder) {
        showAlert('Lütfen ödemenin bağlanacağı aktif bir sipariş seçin.', 'warning', 'Doğrulama Hatası');
        return;
      }

      const total = parseFloat(payAmount) || activeOrder.totalPrice;
      const paid = parseFloat(payPaid) || 0;
      const remaining = total - paid;
      const finalStatus: Payment['status'] = remaining === 0 ? 'Paid' : paid > 0 ? 'Partial' : 'Pending';

      const newPayment: Payment = {
        id: `TXN-${Math.floor(40000 + Math.random() * 10000)}`,
        customerName: activeOrder.customerName,
        customerInitials: activeOrder.customerInitials,
        email: activeOrder.email,
        amount: total,
        paidAmount: paid,
        remainingAmount: remaining,
        date: currentDateString,
        dueDate: payDueDate ? new Date(payDueDate).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' }) : new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' }),
        method: payMethod,
        status: finalStatus,
        orderId: activeOrder.id
      };
      onAddPayment(newPayment);
      setPayOrdId(''); setPayAmount(''); setPayPaid(''); setPayDueDate('');
    } 
    
    else if (activeForm === 'shipment') {
      const activeOrder = orders.find(o => o.id === shipOrdId);
      if (!activeOrder) {
        showAlert('Lütfen gönderilecek aktif bir sipariş seçin.', 'warning', 'Doğrulama Hatası');
        return;
      }

      const newShipment: Shipment = {
        id: `#SH-${Math.floor(90000 + Math.random() * 10000)}`,
        carrier: shipCarrier,
        carrierService: `${shipCarrier} ${shipCarrier === 'FedEx' ? 'Standart' : shipCarrier === 'UPS' ? 'Hızlı Kargo' : 'Ekspres'}`,
        customerName: activeOrder.customerName,
        customerInitials: activeOrder.customerInitials,
        destination: shipDestination || 'Belirtilmedi',
        status: 'Preparing',
        progressStep: 1,
        estDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' }),
        origin: shipOrigin,
        driver: shipDriver || 'Sürücü Atanmadı',
        vehicle: shipVehicle || 'Araç Atanmadı',
        driverAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150',
        notes: shipNotes || 'Standart teslimat talimatları geçerlidir.',
        timeline: [
          {
            title: 'Barkod Yazdırıldı ve Paketlendi',
            time: `${currentDateString} • Barkod şubede basıldı ve teslimat oluşturuldu.`,
            iconType: 'package_2'
          }
        ],
        orderId: activeOrder.id
      };
      onAddShipment(newShipment);
      setShipOrdId(''); setShipDestination(''); setShipDriver(''); setShipVehicle(''); setShipNotes('');
    }

    onClose();
  };

  const tabs: { id: EntityType; label: string; icon: any }[] = [
    { id: 'customer', label: 'Müşteri', icon: Users },
    { id: 'quotation', label: 'Teklif', icon: FileText },
    { id: 'order', label: 'Sipariş', icon: ShoppingCart },
    { id: 'payment', label: 'Ödeme', icon: CreditCard },
    { id: 'shipment', label: 'Sevkiyat', icon: Truck },
  ];

  return (
    <div className="fixed inset-0 bg-slate-900/30 backdrop-blur-xs flex items-center justify-center z-50 p-4 transition-all">
      <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-in fade-in zoom-in duration-200 border border-slate-100 dark:border-slate-800">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/40">
          <div className="text-left">
            <h3 className="font-sans font-bold text-lg text-slate-900 dark:text-white">Yeni İşlem Ekle</h3>
            <p className="font-sans text-xs text-slate-500">İş akışınızda yeni bir yaşam döngüsü adımı kaydedin.</p>
          </div>
          <button 
            id="close-modal-btn"
            onClick={onClose} 
            className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-slate-100 dark:border-slate-800 overflow-x-auto scrollbar-hide bg-slate-50/50 dark:bg-slate-850 p-2 gap-1 shrink-0">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeForm === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveForm(tab.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-sans text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isSelected 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/40'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Form */}
        <form onSubmit={handleSubmit} className="flex-grow p-6 overflow-y-auto space-y-4">
          
          {/* CUSTOMER FORM */}
          {activeForm === 'customer' && (
            <div className="space-y-4 text-slate-800 dark:text-slate-100 text-left">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Şirket / Organizasyon Adı *</label>
                  <input 
                    type="text" 
                    required 
                    value={custCompany} 
                    onChange={(e) => setCustCompany(e.target.value)}
                    placeholder="Örn. Apex Dynamics"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white dark:focus:bg-slate-900 focus:border-indigo-500 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Yetkili Kişi Adı Soyadı *</label>
                  <input 
                    type="text" 
                    required 
                    value={custName} 
                    onChange={(e) => setCustName(e.target.value)}
                    placeholder="Örn. Sarah Jenkins"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white dark:focus:bg-slate-900 focus:border-indigo-500 outline-none transition-all"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">E-posta Adresi *</label>
                  <input 
                    type="email" 
                    required 
                    value={custEmail} 
                    onChange={(e) => setCustEmail(e.target.value)}
                    placeholder="s.jenkins@apexdynamics.com"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white dark:focus:bg-slate-900 focus:border-indigo-500 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Telefon Numarası</label>
                  <input 
                    type="text" 
                    value={custPhone} 
                    onChange={(e) => setCustPhone(e.target.value)}
                    placeholder="+90 (555) 012-3456"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white dark:focus:bg-slate-900 focus:border-indigo-500 outline-none transition-all"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Vergi Dairesi</label>
                  <input 
                    type="text" 
                    value={custTaxOffice} 
                    onChange={(e) => setCustTaxOffice(e.target.value)}
                    placeholder="Örn. Kadıköy Vergi Dairesi"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white dark:focus:bg-slate-900 focus:border-indigo-500 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Vergi Numarası</label>
                  <input 
                    type="text" 
                    value={custTaxNumber} 
                    onChange={(e) => setCustTaxNumber(e.target.value)}
                    placeholder="Örn. 99882211"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white dark:focus:bg-slate-900 focus:border-indigo-500 outline-none transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">İş Adresi</label>
                <input 
                  type="text" 
                  value={custAddress} 
                  onChange={(e) => setCustAddress(e.target.value)}
                  placeholder="Örn. Caferağa Mah. Moda Cad. No: 12, Kadıköy, İstanbul"
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white dark:focus:bg-slate-900 focus:border-indigo-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Dahili Notlar</label>
                <textarea 
                  value={custNotes} 
                  onChange={(e) => setCustNotes(e.target.value)}
                  placeholder="Müşteri referansları, teslimat kısıtlamaları veya özel notlar..."
                  rows={2}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white dark:focus:bg-slate-900 outline-none transition-all"
                />
              </div>
            </div>
          )}

          {/* QUOTATION FORM */}
          {activeForm === 'quotation' && (
            <div className="space-y-4 text-slate-800 dark:text-slate-100 text-left">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Müşteri / Aday Adı *</label>
                  <input 
                    type="text" 
                    required 
                    value={quotName} 
                    onChange={(e) => setQuotName(e.target.value)}
                    placeholder="Örn. Nexus Solutions"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white dark:focus:bg-slate-900 focus:border-indigo-500 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Birincil E-posta</label>
                  <input 
                    type="email" 
                    value={quotEmail} 
                    onChange={(e) => setQuotEmail(e.target.value)}
                    placeholder="Örn. nexus-corp@mail.com"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white dark:focus:bg-slate-900 focus:border-indigo-500 outline-none transition-all"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Geçerlilik Tarihi *</label>
                  <input 
                    type="date" 
                    required 
                    value={quotValidUntil} 
                    onChange={(e) => setQuotValidUntil(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white dark:focus:bg-slate-900 outline-none cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Durum</label>
                  <select 
                    value={quotStatus} 
                    onChange={(e) => setQuotStatus(e.target.value as any)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white outline-none cursor-pointer"
                  >
                    <option value="Draft">Taslak</option>
                    <option value="Waiting Approval">Onay Bekliyor</option>
                    <option value="Approved">Onaylandı</option>
                    <option value="Rejected">Reddedildi</option>
                  </select>
                </div>
              </div>

              {/* DYNAMIC ITEMS GRID TABLE */}
              <div className="pt-2">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-sans font-bold text-xs text-slate-600 dark:text-slate-400 uppercase tracking-wider">Teklif Kalemleri</h4>
                  <button
                    type="button"
                    onClick={handleAddQuotationItemRow}
                    className="flex items-center gap-1 text-[10px] font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 dark:bg-indigo-950/40 px-2 py-1 rounded-md cursor-pointer transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Kalem Ekle</span>
                  </button>
                </div>

                <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                  {quotItems.map((item, idx) => (
                    <div key={idx} className="grid grid-cols-12 gap-2 items-center bg-slate-50 dark:bg-slate-800/40 p-2 rounded-lg border border-slate-200 dark:border-slate-700">
                      <div className="col-span-4">
                        <input
                          type="text"
                          required
                          value={item.productName}
                          onChange={(e) => handleUpdateQuotationItem(idx, 'productName', e.target.value)}
                          placeholder="Ürün/Hizmet Adı"
                          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 px-2 py-1.5 rounded text-xs outline-none"
                        />
                      </div>
                      <div className="col-span-2">
                        <input
                          type="number"
                          min="1"
                          required
                          value={item.quantity}
                          onChange={(e) => handleUpdateQuotationItem(idx, 'quantity', parseInt(e.target.value) || 0)}
                          placeholder="Miktar"
                          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 px-2 py-1.5 rounded text-xs outline-none"
                        />
                      </div>
                      <div className="col-span-2">
                        <input
                          type="number"
                          step="0.01"
                          required
                          value={item.unitPrice}
                          onChange={(e) => handleUpdateQuotationItem(idx, 'unitPrice', parseFloat(e.target.value) || 0)}
                          placeholder="B.Fiyat"
                          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 px-2 py-1.5 rounded text-xs outline-none"
                        />
                      </div>
                      <div className="col-span-1">
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={item.discount}
                          onChange={(e) => handleUpdateQuotationItem(idx, 'discount', parseFloat(e.target.value) || 0)}
                          placeholder="İnd%"
                          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 px-1 py-1.5 rounded text-xs outline-none"
                          title="İndirim Yüzdesi"
                        />
                      </div>
                      <div className="col-span-1">
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={item.taxRate}
                          onChange={(e) => handleUpdateQuotationItem(idx, 'taxRate', parseFloat(e.target.value) || 0)}
                          placeholder="KDV%"
                          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 px-1 py-1.5 rounded text-xs outline-none"
                          title="Vergi Oranı Yüzdesi"
                        />
                      </div>
                      <div className="col-span-1 text-center font-bold text-[10px] text-slate-700 dark:text-slate-300">
                        ${item.total.toLocaleString()}
                      </div>
                      <div className="col-span-1 text-right">
                        <button
                          type="button"
                          disabled={quotItems.length === 1}
                          onClick={() => handleRemoveQuotationItemRow(idx)}
                          className="p-1 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded disabled:opacity-20 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-3 text-right bg-slate-50 dark:bg-slate-800/40 p-3 rounded-lg border border-slate-150 dark:border-slate-700">
                  <span className="font-sans text-xs text-slate-500 mr-2 font-bold">Tahmini Toplam:</span>
                  <span className="font-sans text-base font-bold text-slate-900 dark:text-white">${calculateQuotationTotal().toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                </div>
              </div>
            </div>
          )}

          {/* ORDER FORM */}
          {activeForm === 'order' && (
            <div className="space-y-4 text-slate-800 dark:text-slate-100 text-left">
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Müşteri Seçin *</label>
                <select
                  required
                  value={ordCustId}
                  onChange={(e) => setOrdCustId(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white outline-none cursor-pointer"
                >
                  <option value="">-- Müşteri Seçin --</option>
                  {customers.map(c => (
                    <option key={c.id} value={c.id}>{c.company} ({c.name})</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Ürün Açıklaması / Adı</label>
                  <input 
                    type="text" 
                    value={ordProduct} 
                    onChange={(e) => setOrdProduct(e.target.value)}
                    placeholder="Örn. Kurumsal Donanım Paketi"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Miktar</label>
                    <input 
                      type="number" 
                      min="1"
                      value={ordQuantity} 
                      onChange={(e) => setOrdQuantity(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Fiyat ($) *</label>
                    <input 
                      type="number" 
                      step="0.01"
                      required
                      value={ordPrice} 
                      onChange={(e) => setOrdPrice(e.target.value)}
                      placeholder="1200.00"
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white outline-none"
                    />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Sipariş Önceliği</label>
                  <select 
                    value={ordPriority} 
                    onChange={(e) => setOrdPriority(e.target.value as any)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white outline-none cursor-pointer"
                  >
                    <option value="Low">Düşük</option>
                    <option value="Medium">Orta</option>
                    <option value="High">Yüksek</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Tahmini Teslim Tarihi</label>
                  <input 
                    type="date" 
                    value={ordEstDelivery} 
                    onChange={(e) => setOrdEstDelivery(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white outline-none cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Hazırlanma Durumu</label>
                  <select 
                    value={ordStatus} 
                    onChange={(e) => setOrdStatus(e.target.value as any)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white outline-none cursor-pointer"
                  >
                    <option value="New">Yeni Sipariş</option>
                    <option value="Preparing">Hazırlanıyor</option>
                    <option value="Waiting Payment">Ödeme Bekliyor</option>
                    <option value="Ready">Hazır</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Sipariş Detayları / Açıklama</label>
                <textarea 
                  value={ordDesc} 
                  onChange={(e) => setOrdDesc(e.target.value)}
                  placeholder="Örn. Kullanım kılavuzları ve yapılandırma talimatlarını ekleyin."
                  rows={2}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white outline-none"
                />
              </div>
            </div>
          )}

          {/* PAYMENT FORM */}
          {activeForm === 'payment' && (
            <div className="space-y-4 text-slate-800 dark:text-slate-100 text-left">
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Aktif Siparişe Bağla *</label>
                <select
                  required
                  value={payOrdId}
                  onChange={(e) => {
                    setPayOrdId(e.target.value);
                    // Autofill outstanding amount
                    const ord = orders.find(o => o.id === e.target.value);
                    if (ord) {
                      setPayAmount(ord.totalPrice.toString());
                      setPayPaid(ord.totalPrice.toString()); // default full paid
                    }
                  }}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white outline-none cursor-pointer"
                >
                  <option value="">-- Sipariş Seçin --</option>
                  {orders.map(o => (
                    <option key={o.id} value={o.id}>{o.id} - {o.customerName} (${o.totalPrice.toLocaleString()})</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Fatura Toplam Tutarı ($) *</label>
                  <input 
                    type="number" 
                    step="0.01"
                    required
                    value={payAmount} 
                    onChange={(e) => setPayAmount(e.target.value)}
                    placeholder="2450.00"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Ödenen Tutar ($)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    value={payPaid} 
                    onChange={(e) => setPayPaid(e.target.value)}
                    placeholder="0.00"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Son Ödeme (Vade) Tarihi *</label>
                  <input 
                    type="date" 
                    required 
                    value={payDueDate} 
                    onChange={(e) => setPayDueDate(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white outline-none cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Ödeme Yöntemi</label>
                  <select 
                    value={payMethod} 
                    onChange={(e) => setPayMethod(e.target.value as any)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white outline-none cursor-pointer"
                  >
                    <option value="Card">Kredi Kartı</option>
                    <option value="Bank">Banka Havalesi / EFT</option>
                    <option value="Cash">Nakit Ödeme</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* SHIPMENT/DELIVERY FORM */}
          {activeForm === 'shipment' && (
            <div className="space-y-4 text-slate-800 dark:text-slate-100 text-left">
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Gönderilecek Siparişi Seçin *</label>
                <select
                  required
                  value={shipOrdId}
                  onChange={(e) => {
                    setShipOrdId(e.target.value);
                    const ord = orders.find(o => o.id === e.target.value);
                    // Prefill destination from customer profile if available
                    if (ord) {
                      const cust = customers.find(c => c.name === ord.customerName);
                      if (cust && cust.address !== 'Not Specified') {
                        setShipDestination(cust.address);
                      }
                    }
                  }}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white outline-none cursor-pointer"
                >
                  <option value="">-- Sipariş Seçin --</option>
                  {orders.filter(o => o.status !== 'Completed' && o.status !== 'Cancelled').map(o => (
                    <option key={o.id} value={o.id}>{o.id} - {o.customerName} ({o.status === 'New' ? 'Yeni' : o.status === 'Preparing' ? 'Hazırlanıyor' : o.status === 'Waiting Payment' ? 'Ödeme Bekliyor' : 'Hazır'})</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Kargo Firması</label>
                  <select 
                    value={shipCarrier} 
                    onChange={(e) => setShipCarrier(e.target.value as any)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white outline-none cursor-pointer"
                  >
                    <option value="FedEx">FedEx Lojistik</option>
                    <option value="UPS">UPS Kargo</option>
                    <option value="DHL">DHL Ekspres</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Teslimat Adresi / Konum *</label>
                  <input 
                    type="text" 
                    required 
                    value={shipDestination} 
                    onChange={(e) => setShipDestination(e.target.value)}
                    placeholder="Örn. Kadıköy, İstanbul"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Çıkış Şubesi</label>
                  <input 
                    type="text" 
                    value={shipOrigin} 
                    onChange={(e) => setShipOrigin(e.target.value)}
                    placeholder="Örn. Kartal Aktarma Şubesi"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Atanan Sürücü</label>
                  <input 
                    type="text" 
                    value={shipDriver} 
                    onChange={(e) => setShipDriver(e.target.value)}
                    placeholder="Marcus Thorne"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Araç Plaka / Kod ID</label>
                  <input 
                    type="text" 
                    value={shipVehicle} 
                    onChange={(e) => setShipVehicle(e.target.value)}
                    placeholder="34 ABC 123"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Teslimat Talimatları / Notlar</label>
                <textarea 
                  value={shipNotes} 
                  onChange={(e) => setShipNotes(e.target.value)}
                  placeholder="Örn. Vardığında bina resepsiyonuna teslim edin."
                  rows={2}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 font-sans text-sm focus:bg-white outline-none transition-all"
                />
              </div>
            </div>
          )}

          {/* Submit */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-850 flex gap-3 shrink-0">
            <button 
              id="cancel-modal-btn"
              type="button" 
              onClick={onClose} 
              className="flex-1 py-3 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-sans font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors cursor-pointer"
            >
              İptal Et
            </button>
            <button 
              id="submit-modal-btn"
              type="submit" 
              className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-sans font-semibold text-sm shadow-md shadow-indigo-100 dark:shadow-none transition-all cursor-pointer"
            >
              Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
