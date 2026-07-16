import React, { useState } from 'react';
import { 
  Search, 
  Phone, 
  Mail, 
  Trash2, 
  Edit2, 
  Eye, 
  X, 
  MapPin, 
  FileText, 
  Briefcase,
  Building,
  CheckCircle,
  XCircle,
  HelpCircle,
  FileWarning
} from 'lucide-react';
import { Customer, UserRole } from '../types';

interface CustomersViewProps {
  customers: Customer[];
  onDeleteCustomer: (id: string) => void;
  onUpdateCustomer: (updatedCustomer: Customer) => void;
  activeRole: UserRole;
  showAlert: (message: string, type?: 'info' | 'success' | 'warning' | 'danger', title?: string) => void;
}

export default function CustomersView({ 
  customers, 
  onDeleteCustomer, 
  onUpdateCustomer,
  activeRole,
  showAlert 
}: CustomersViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  
  // Edit mode drawer states
  const [isEditing, setIsEditing] = useState(false);
  const [editCompany, setEditCompany] = useState('');
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editTaxOffice, setEditTaxOffice] = useState('');
  const [editTaxNumber, setEditTaxNumber] = useState('');
  const [editAddress, setEditAddress] = useState('');
  const [editStatus, setEditStatus] = useState<'Active' | 'Inactive'>('Active');

  // Delete modal state
  const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(null);

  // Filter customers by search term
  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (c.phone && c.phone.includes(searchTerm))
  );

  const handleOpenDetails = (c: Customer) => {
    setSelectedCustomer(c);
    setIsEditing(false);
  };

  const handleStartEdit = (c: Customer) => {
    setEditCompany(c.company);
    setEditName(c.name);
    setEditEmail(c.email);
    setEditPhone(c.phone || '');
    setEditTaxOffice(c.taxOffice || '');
    setEditTaxNumber(c.taxNumber || '');
    setEditAddress(c.address || '');
    setEditStatus(c.status);
    setIsEditing(true);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomer) return;

    const updated: Customer = {
      ...selectedCustomer,
      company: editCompany,
      name: editName,
      email: editEmail,
      phone: editPhone,
      taxOffice: editTaxOffice,
      taxNumber: editTaxNumber,
      address: editAddress,
      status: editStatus
    };

    onUpdateCustomer(updated);
    setSelectedCustomer(updated);
    setIsEditing(false);
    showAlert('Müşteri bilgileri başarıyla güncellendi.', 'success', 'Profil Güncellendi');
  };

  const handleDeleteClick = (c: Customer, e: React.MouseEvent) => {
    e.stopPropagation();
    setCustomerToDelete(c);
  };

  const handleConfirmDelete = () => {
    if (customerToDelete) {
      onDeleteCustomer(customerToDelete.id);
      if (selectedCustomer && selectedCustomer.id === customerToDelete.id) {
        setSelectedCustomer(null);
      }
      showAlert(`${customerToDelete.company} müşteri kaydı sistemden silindi.`, 'warning', 'Kayıt Silindi');
      setCustomerToDelete(null);
    }
  };

  return (
    <div className="space-y-6 text-slate-800 dark:text-slate-100">
      
      {/* Search Header Options */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 items-center">
        <div className="relative w-full sm:max-w-md text-left">
          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Müşterileri isim veya şirkete göre arayın..."
            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 rounded-xl pl-11 pr-4 py-2.5 font-sans text-sm focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900/20 outline-none transition-all shadow-xs"
          />
        </div>
        <div className="text-sm font-semibold text-slate-500 shrink-0">
          Toplam Kayıt: <strong className="text-slate-800 dark:text-white">{filteredCustomers.length} Müşteri</strong>
        </div>
      </div>

      {/* Main Customers Ledger Grid */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850/50">
                <th className="p-4 font-sans font-bold text-slate-400 uppercase tracking-wider w-12"></th>
                <th className="p-4 font-sans font-bold text-slate-400 uppercase tracking-wider">Müşteri / Yetkili</th>
                <th className="p-4 font-sans font-bold text-slate-400 uppercase tracking-wider">Şirket</th>
                <th className="p-4 font-sans font-bold text-slate-400 uppercase tracking-wider">E-posta</th>
                <th className="p-4 font-sans font-bold text-slate-400 uppercase tracking-wider">Telefon</th>
                <th className="p-4 font-sans font-bold text-slate-400 uppercase tracking-wider">Filing Durumu</th>
                <th className="p-4 font-sans font-bold text-slate-400 uppercase tracking-wider">Kayıt Tarihi</th>
                <th className="p-4 font-sans font-bold text-slate-400 uppercase tracking-wider text-right">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {filteredCustomers.map((c) => (
                <tr 
                  key={c.id} 
                  onClick={() => handleOpenDetails(c)}
                  className="hover:bg-slate-50/50 dark:hover:bg-slate-800/25 transition-colors cursor-pointer group"
                >
                  <td className="p-4">
                    <img 
                      src={c.avatar} 
                      alt={c.name} 
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-slate-100 dark:ring-slate-800 group-hover:ring-indigo-500/20"
                      referrerPolicy="no-referrer"
                    />
                  </td>
                  <td className="p-4">
                    <p className="font-sans font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{c.name}</p>
                    <span className="text-[10px] text-slate-400 font-semibold uppercase font-mono">{c.id}</span>
                  </td>
                  <td className="p-4 font-sans font-semibold text-slate-700 dark:text-slate-350">{c.company}</td>
                  <td className="p-4 font-mono text-slate-500">{c.email}</td>
                  <td className="p-4 font-mono text-slate-500">{c.phone || '-'}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      c.status === 'Active' 
                        ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400' 
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                    }`}>
                      <span className={`w-1 h-1 rounded-full ${c.status === 'Active' ? 'bg-emerald-500' : 'bg-slate-400'}`}></span>
                      <span>{c.status === 'Active' ? 'Aktif' : 'Aktif Değil'}</span>
                    </span>
                  </td>
                  <td className="p-4 font-sans font-medium text-slate-500">{c.createdAt}</td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2" onClick={e => e.stopPropagation()}>
                      <button 
                        onClick={() => handleOpenDetails(c)}
                        className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg transition-colors cursor-pointer"
                        title="Profili İncele"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {activeRole !== 'Warehouse' && (
                        <>
                          <button 
                            onClick={() => handleStartEdit(c)}
                            className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg transition-colors cursor-pointer"
                            title="Müşteriyi Düzenle"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={(e) => handleDeleteClick(c, e)}
                            className="p-1.5 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-slate-400 hover:text-rose-600 rounded-lg transition-colors cursor-pointer"
                            title="Dosyayı Sil"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filteredCustomers.length === 0 && (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-400 font-sans text-xs">
                    Arama kriterlerinize uygun müşteri bulunamadı.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Side Profile Folder Slide-out Drawer */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-slate-900/20 backdrop-blur-xs" onClick={() => setSelectedCustomer(null)}></div>
          <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col p-6 animate-in slide-in-from-right duration-250 border-l border-slate-100 dark:border-slate-800 text-left overflow-y-auto">
            
            {/* Drawer Header */}
            <div className="flex justify-between items-start pb-5 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-xl">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-base text-slate-900 dark:text-white">Müşteri Profil Dosyası</h3>
                  <p className="font-mono text-[10px] text-slate-400 font-bold uppercase">Müşteri ID: {selectedCustomer.id}</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedCustomer(null)}
                className="p-1.5 hover:bg-slate-150 dark:hover:bg-slate-800 rounded-full transition-colors cursor-pointer text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Profile Content View */}
            {!isEditing ? (
              <div className="flex-1 py-6 space-y-6">
                
                {/* Visual Avatar Header */}
                <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-850 p-4 border border-slate-200/50 dark:border-slate-800/80 rounded-2xl">
                  <img 
                    src={selectedCustomer.avatar} 
                    alt={selectedCustomer.name} 
                    className="w-16 h-16 rounded-2xl object-cover ring-2 ring-indigo-500/20"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-sans font-bold text-lg text-slate-900 dark:text-white leading-tight">{selectedCustomer.name}</h4>
                    <p className="font-sans font-semibold text-xs text-slate-400 mt-0.5">{selectedCustomer.company}</p>
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold mt-2 ${
                      selectedCustomer.status === 'Active' 
                        ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400' 
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                    }`}>
                      <span className={`w-1 h-1 rounded-full ${selectedCustomer.status === 'Active' ? 'bg-emerald-500' : 'bg-slate-400'}`}></span>
                      <span>{selectedCustomer.status === 'Active' ? 'Aktif' : 'Aktif Değil'}</span>
                    </span>
                  </div>
                </div>

                {/* Corporate Tax Verifications */}
                <div className="space-y-3.5">
                  <h5 className="font-sans font-bold text-xs text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Building className="w-4 h-4 text-slate-400" />
                    <span>Kurumsal Fatura Bilgileri</span>
                  </h5>
                  <div className="grid grid-cols-2 gap-4 bg-slate-50/50 dark:bg-slate-850/30 p-4 rounded-xl border border-slate-150 dark:border-slate-800/50 text-xs">
                    <div>
                      <p className="text-slate-400 font-semibold">Vergi Dairesi</p>
                      <p className="font-sans font-bold text-slate-850 dark:text-slate-200 mt-0.5">{selectedCustomer.taxOffice || 'Belirtilmedi'}</p>
                    </div>
                    <div>
                      <p className="text-slate-400 font-semibold">Vergi Numarası</p>
                      <p className="font-sans font-bold text-slate-850 dark:text-slate-200 mt-0.5">{selectedCustomer.taxNumber || 'Belirtilmedi'}</p>
                    </div>
                    <div className="col-span-2 border-t border-slate-100 dark:border-slate-800/60 pt-3">
                      <p className="text-slate-400 font-semibold">Fatura Adresi</p>
                      <div className="flex gap-1.5 mt-1 font-sans text-slate-700 dark:text-slate-300 leading-normal">
                        <MapPin className="w-4 h-4 shrink-0 text-slate-450 mt-0.5" />
                        <span>{selectedCustomer.address}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Direct Contacts Info */}
                <div className="space-y-3.5">
                  <h5 className="font-sans font-bold text-xs text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Phone className="w-4 h-4 text-slate-400" />
                    <span>İletişim Bilgileri</span>
                  </h5>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between items-center py-2 px-3 hover:bg-slate-50 dark:hover:bg-slate-800/30 rounded-lg transition-colors">
                      <span className="text-slate-400 font-semibold">Telefon Numarası</span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-slate-700 dark:text-slate-350">{selectedCustomer.phone || '-'}</span>
                        {selectedCustomer.phone && (
                          <button 
                            onClick={() => showAlert(`${selectedCustomer.name} (${selectedCustomer.phone}) aranıyor... (Simülasyon)`, "info", "Telefon Arama Simülasyonu")}
                            className="p-1 hover:bg-indigo-50 text-indigo-600 rounded cursor-pointer"
                            title="Telefonu Ara"
                          >
                            <Phone className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="flex justify-between items-center py-2 px-3 hover:bg-slate-50 dark:hover:bg-slate-800/30 rounded-lg transition-colors">
                      <span className="text-slate-400 font-semibold">Kayıtlı E-posta</span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-slate-700 dark:text-slate-350">{selectedCustomer.email}</span>
                        <button 
                          onClick={() => showAlert(`${selectedCustomer.email} adresine e-posta taslağı oluşturuldu. (Simülasyon)`, "success", "E-posta Gönderme Simülasyonu")}
                          className="p-1 hover:bg-indigo-50 text-indigo-600 rounded cursor-pointer"
                          title="E-posta Gönder"
                        >
                          <Mail className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Operations logs timeline */}
                <div className="space-y-3.5">
                  <h5 className="font-sans font-bold text-xs text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-slate-400" />
                    <span>Operasyonel Geçmiş</span>
                  </h5>
                  <div className="space-y-3.5 pl-3 border-l-2 border-slate-100 dark:border-slate-800">
                    {selectedCustomer.recentActivity?.map((act, i) => (
                      <div key={i} className="relative text-xs">
                        <span className={`absolute -left-[17px] top-1.5 w-2 h-2 rounded-full ${act.isPrimary ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-slate-700'}`}></span>
                        <p className={`font-sans ${act.isPrimary ? 'font-bold text-slate-850 dark:text-slate-200' : 'text-slate-500'}`}>{act.description}</p>
                        <span className="text-[10px] text-slate-400 block mt-0.5">{act.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Drawer Action Toolbar */}
                {activeRole !== 'Warehouse' && (
                  <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex gap-3 mt-auto">
                    <button
                      onClick={() => handleStartEdit(selectedCustomer)}
                      className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-sans font-bold text-xs transition-colors cursor-pointer text-center"
                    >
                      Profili Düzenle
                    </button>
                    <button
                      onClick={(e) => handleDeleteClick(selectedCustomer, e)}
                      className="py-2.5 px-4 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 text-rose-600 rounded-xl font-sans font-bold text-xs transition-colors cursor-pointer text-center"
                      title="Müşteri Kaydını Sil"
                    >
                      <Trash2 className="w-4 h-4 inline-block" />
                    </button>
                  </div>
                )}

              </div>
            ) : (
              /* Profile Edit Form inside Drawer */
              <form onSubmit={handleSaveEdit} className="flex-grow py-6 space-y-4 flex flex-col justify-between">
                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block font-sans font-bold text-slate-400 uppercase tracking-wider mb-1">Şirket / Organizasyon Adı *</label>
                    <input 
                      type="text" 
                      required 
                      value={editCompany} 
                      onChange={(e) => setEditCompany(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-250 dark:border-slate-700 rounded-lg px-3 py-2 outline-none font-sans text-sm focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block font-sans font-bold text-slate-400 uppercase tracking-wider mb-1">Yetkili Kişi Adı Soyadı *</label>
                    <input 
                      type="text" 
                      required 
                      value={editName} 
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-250 dark:border-slate-700 rounded-lg px-3 py-2 outline-none font-sans text-sm focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block font-sans font-bold text-slate-400 uppercase tracking-wider mb-1">E-posta Adresi *</label>
                    <input 
                      type="email" 
                      required 
                      value={editEmail} 
                      onChange={(e) => setEditEmail(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-250 dark:border-slate-700 rounded-lg px-3 py-2 outline-none font-sans text-sm focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block font-sans font-bold text-slate-400 uppercase tracking-wider mb-1">Telefon Numarası</label>
                    <input 
                      type="text" 
                      value={editPhone} 
                      onChange={(e) => setEditPhone(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-250 dark:border-slate-700 rounded-lg px-3 py-2 outline-none font-sans text-sm focus:border-indigo-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans font-bold text-slate-400 uppercase tracking-wider mb-1">Vergi Dairesi</label>
                      <input 
                        type="text" 
                        value={editTaxOffice} 
                        onChange={(e) => setEditTaxOffice(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-250 dark:border-slate-700 rounded-lg px-3 py-2 outline-none font-sans text-sm"
                      />
                    </div>
                    <div>
                      <label className="block font-sans font-bold text-slate-400 uppercase tracking-wider mb-1">Vergi Numarası</label>
                      <input 
                        type="text" 
                        value={editTaxNumber} 
                        onChange={(e) => setEditTaxNumber(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-250 dark:border-slate-700 rounded-lg px-3 py-2 outline-none font-sans text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-sans font-bold text-slate-400 uppercase tracking-wider mb-1">İş / Fatura Adresi</label>
                    <input 
                      type="text" 
                      value={editAddress} 
                      onChange={(e) => setEditAddress(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-250 dark:border-slate-700 rounded-lg px-3 py-2 outline-none font-sans text-sm focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block font-sans font-bold text-slate-400 uppercase tracking-wider mb-1">Kayıt Durumu</label>
                    <select 
                      value={editStatus} 
                      onChange={(e) => setEditStatus(e.target.value as any)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-250 dark:border-slate-700 rounded-lg px-3 py-2 outline-none cursor-pointer"
                    >
                      <option value="Active">Aktif</option>
                      <option value="Inactive">Aktif Değil</option>
                    </select>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex gap-3 mt-8">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="flex-1 py-2.5 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-350 rounded-xl font-sans font-bold text-xs transition-colors cursor-pointer text-center bg-transparent"
                  >
                    İptal Et
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-sans font-bold text-xs transition-colors cursor-pointer text-center"
                  >
                    Değişiklikleri Kaydet
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

      {/* Delete Confirmation Alert Modal Overlay */}
      {customerToDelete && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs animate-fade-in" onClick={() => setCustomerToDelete(null)}></div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-md shadow-2xl p-6 border border-slate-100 dark:border-slate-800 z-50 text-left animate-in zoom-in-95 duration-200">
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 rounded-2xl shrink-0">
                <FileWarning className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h4 className="font-sans font-bold text-base text-slate-900 dark:text-white">Müşteri Kaydını Silmeyi Onayla</h4>
                <p className="font-sans text-xs text-slate-500 leading-relaxed">
                  <strong>{customerToDelete.company} ({customerToDelete.name})</strong> için müşteri kaydını silmek istediğinizden emin misiniz?
                </p>
                <p className="font-sans text-[11px] text-slate-400 leading-normal">
                  Bu işlem kalıcıdır; bu hesapla ilişkili tüm denetim günlüklerini, aktif teklifleri ve bekleyen siparişleri silecektir.
                </p>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button 
                onClick={() => setCustomerToDelete(null)}
                className="flex-1 py-2.5 border border-slate-200 dark:border-slate-700 text-slate-750 dark:text-slate-300 rounded-xl font-sans font-bold text-xs hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                İptal Et
              </button>
              <button 
                onClick={handleConfirmDelete}
                className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-750 text-white rounded-xl font-sans font-bold text-xs shadow-md shadow-rose-100 dark:shadow-none transition-colors cursor-pointer"
              >
                Müşteriyi Sil
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
