import { useState, useEffect } from 'react';
import { 
  Truck, 
  Trash2, 
  X, 
  Plus, 
  AlertTriangle,
  Clock,
  Compass,
  MapPin,
  Play,
  ChevronLeft,
  ChevronRight,
  User
} from 'lucide-react';
import { Shipment } from '../types';

interface DeliveriesViewProps {
  shipments: Shipment[];
  onDeleteShipment: (id: string) => void;
  onUpdateShipmentStatus: (id: string, status: Shipment['status'], progressStep: number, timelineUpdate?: any) => void;
  onAddNewClick: () => void;
  searchTerm: string;
  showAlert: (message: string, type?: 'info' | 'success' | 'warning' | 'danger', title?: string) => void;
}

const STATUS_LABELS = {
  Preparing: 'Hazırlanıyor',
  Ready: 'Hazır',
  Shipped: 'Yolda',
  Delivered: 'Teslim Edildi'
};

export default function DeliveriesView({
  shipments,
  onDeleteShipment,
  onUpdateShipmentStatus,
  onAddNewClick,
  searchTerm,
  showAlert
}: DeliveriesViewProps) {
  const [activeTab, setActiveTab] = useState<'All' | Shipment['status']>('All');
  const [selectedShip, setSelectedShip] = useState<Shipment | null>(null);

  // Simulated live telemetry state
  const [latitude, setLatitude] = useState(30.2672);
  const [longitude, setLongitude] = useState(-97.7431);

  useEffect(() => {
    // Slowly jitter coordinates to look "live"
    const interval = setInterval(() => {
      setLatitude(prev => prev + (Math.random() - 0.5) * 0.002);
      setLongitude(prev => prev + (Math.random() - 0.5) * 0.002);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Metrics
  const totalCount = shipments.length;
  const preparingCount = shipments.filter(s => s.status === 'Preparing').length;
  const readyCount = shipments.filter(s => s.status === 'Ready').length;
  const shippedCount = shipments.filter(s => s.status === 'Shipped').length;
  const deliveredCount = shipments.filter(s => s.status === 'Delivered').length;

  // Filter listings
  const filteredShipments = shipments.filter(s => {
    const matchesSearch = 
      s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.carrier.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.destination.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = 
      activeTab === 'All' ? true : s.status === activeTab;

    return matchesSearch && matchesStatus;
  });

  const handleRowClick = (ship: Shipment) => {
    setSelectedShip(ship);
  };

  const handleSimulateNextStep = () => {
    if (!selectedShip) return;
    const currentStep = selectedShip.progressStep;
    if (currentStep >= 4) {
      showAlert("Kargo zaten başarıyla Teslim Edildi!", "success", "Teslimat Tamamlandı");
      return;
    }

    const nextStep = currentStep + 1;
    let nextStatus: Shipment['status'] = 'Preparing';
    let timelineTitle = '';
    let timelineDetail = '';

    if (nextStep === 2) {
      nextStatus = 'Ready';
      timelineTitle = 'Kargo Tasnif Edildi ve Hazır';
      timelineDetail = 'Paket hazırlanarak şube müdürü tarafından sevk edilmek üzere onaylandı.';
    } else if (nextStep === 3) {
      nextStatus = 'Shipped';
      timelineTitle = 'Yolda - Dağıtımda';
      timelineDetail = `Paket dağıtım merkezinden yola çıktı. Taşıma Aracı: ${selectedShip.vehicle} · Atanan Sürücü: ${selectedShip.driver}.`;
    } else if (nextStep === 4) {
      nextStatus = 'Delivered';
      timelineTitle = 'Teslim Edildi ve Devredildi';
      timelineDetail = `Paket doğrudan alıcı müşteriye (${selectedShip.customerName}) teslim edildi. Sipariş kapatıldı.`;
    }

    const newTimelineItem = {
      title: timelineTitle,
      time: `${new Date().toLocaleDateString('tr-TR', { month: 'short', day: 'numeric', year: 'numeric' })} • Az Önce`,
      detail: timelineDetail,
      iconType: nextStep === 4 ? 'check_circle' : nextStep === 3 ? 'local_shipping' : 'package_2' as any
    };

    onUpdateShipmentStatus(selectedShip.id, nextStatus, nextStep, newTimelineItem);

    // Sync drawer view state
    setSelectedShip({
      ...selectedShip,
      status: nextStatus,
      progressStep: nextStep,
      timeline: [newTimelineItem, ...selectedShip.timeline]
    });
  };

  return (
    <div className="relative text-slate-800 dark:text-slate-100">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="text-left">
            <h2 className="font-sans font-bold text-2xl text-slate-900 dark:text-white leading-tight">Teslimat Kontrol Merkezi</h2>
            <p className="font-sans text-sm text-slate-500">Kargo duraklarını, taşıyıcı atamalarını ve gerçek zamanlı lojistik hareketlerini takip edin.</p>
          </div>
          <div className="flex items-center gap-3">
            <button 
              id="btn-add-delivery-view"
              onClick={onAddNewClick}
              className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-sans font-semibold text-xs shadow-sm shadow-indigo-100 dark:shadow-none transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Sevkiyat Başlat</span>
            </button>
          </div>
        </div>

        {/* Live Map Panel Container */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-3">
          
          {/* Map Frame */}
          <div className="lg:col-span-2 h-[340px] relative bg-slate-100 dark:bg-slate-950">
            <img 
              id="logistics-map"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1FXDejcDfYXW1L3yl33oxJSBLdzG5TbH-nf4Jp1BqbohZEJey35Tjl6W65Ca_K7KfA0mgklUfYcQoTOR5125OnprDAb_XAbPuV0CX1hsQJSFijhBVxPWdTAfP1OSamZRI_fUbmCQ-TadAUVTaNOYbektEEeVE6JqivO22_u-Wm0Th-R1_7ZkqH2muVKX6kjomaGdZezVt4hFXr8WBTxYyxDFVqhgYqiEvjvE785p3_2aoMbFZQZa4acbY2rEsP0pMGgLAydTxphs" 
              alt="Sevkiyat Harita Genel Görünümü"
              className="w-full h-full object-cover dark:opacity-80"
              referrerPolicy="no-referrer"
            />
            {/* Live pulsing beacons representing trucks */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <span className="relative flex h-5 h-5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-5 w-5 bg-indigo-600 border-2 border-white flex items-center justify-center text-[9px] font-bold text-white shadow-md">
                  OF
                </span>
              </span>
            </div>

            <div className="absolute bottom-1/4 left-1/3 z-10">
              <span className="relative flex h-4 h-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-450 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border border-white"></span>
              </span>
            </div>

            {/* GPS HUD */}
            <div className="absolute bottom-4 left-4 bg-slate-900/95 text-white font-mono text-[10px] p-3.5 rounded-xl backdrop-blur-md border border-slate-700/50 space-y-1 shadow-lg max-w-[220px] text-left">
              <div className="flex items-center gap-1.5 text-indigo-400 font-bold">
                <Compass className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
                <span>LOJİSTİK SİNYAL AKTİF</span>
              </div>
              <p>Enlem: {latitude.toFixed(6)}</p>
              <p>Boylam: {longitude.toFixed(6)}</p>
              <p>Aktif Rota: {shipments.filter(s => s.status === 'Shipped').length} yolda</p>
            </div>
          </div>

          {/* Active Statistics Card Block */}
          <div className="p-6 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850">
            <div className="text-left">
              <h3 className="font-sans font-bold text-base text-slate-900 dark:text-white">Sevkiyat Durumları</h3>
              <p className="font-sans text-xs text-slate-500">Canlı operasyonel durum izleme.</p>
            </div>

            <div className="space-y-3 my-6">
              <div className="flex items-center justify-between p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                <span className="font-sans text-xs font-bold text-slate-700 dark:text-slate-355">Hazırlanan Gönderiler</span>
                <span className="font-sans font-bold text-sm text-slate-900 dark:text-white">{preparingCount}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                <span className="font-sans text-xs font-bold text-slate-700 dark:text-slate-355">Tasnif Edilmiş / Hazır</span>
                <span className="font-sans font-bold text-sm text-indigo-650 dark:text-indigo-400">{readyCount}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                <span className="font-sans text-xs font-bold text-slate-700 dark:text-slate-355">Yolda (Dağıtımda)</span>
                <span className="font-sans font-bold text-sm text-amber-500">{shippedCount}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                <span className="font-sans text-xs font-bold text-slate-700 dark:text-slate-355">Teslim Edilenler</span>
                <span className="font-sans font-bold text-sm text-emerald-600">{deliveredCount}</span>
              </div>
            </div>

            <button 
              onClick={() => showAlert("Teşhis başarıyla tamamlandı. Tüm sevkiyat ve sürücü haberleşme kanalları aktif.", "success", "Taşıyıcı Teşhisi")}
              className="w-full py-2.5 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-xl font-sans font-bold text-xs shadow-xs transition-all cursor-pointer text-center"
            >
              Lojistik Teşhisi Çalıştır
            </button>
          </div>
        </div>

        {/* List Card Container */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="px-6 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850 flex justify-between items-center">
            <div className="flex gap-4 overflow-x-auto scrollbar-hide">
              {(['All', 'Preparing', 'Ready', 'Shipped', 'Delivered'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`font-sans font-bold text-xs pb-1 border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                    activeTab === tab 
                      ? 'text-indigo-600 border-indigo-600' 
                      : 'text-slate-500 border-transparent hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab === 'All' ? 'Tüm Sevkiyatlar' : STATUS_LABELS[tab]}
                </button>
              ))}
            </div>
            <div className="text-xs font-semibold text-slate-400">
              {filteredShipments.length} sevkiyat listelendi
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/40 dark:bg-slate-800/10 border-b border-slate-150 dark:border-slate-800 text-slate-450">
                  <th className="px-6 py-3 font-sans font-bold text-xs uppercase tracking-wider">Takip ID</th>
                  <th className="px-6 py-3 font-sans font-bold text-xs uppercase tracking-wider">Alıcı Müşteri</th>
                  <th className="px-6 py-3 font-sans font-bold text-xs uppercase tracking-wider">Teslimat Konumu</th>
                  <th className="px-6 py-3 font-sans font-bold text-xs uppercase tracking-wider">Kargo Servisi</th>
                  <th className="px-6 py-3 font-sans font-bold text-xs uppercase tracking-wider">İlişkili Sipariş</th>
                  <th className="px-6 py-3 font-sans font-bold text-xs uppercase tracking-wider">Durum</th>
                  <th className="px-6 py-3 font-sans font-bold text-xs uppercase tracking-wider text-right">İşlemler</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-sans text-xs">
                {filteredShipments.map((ship) => {
                  const pct = ship.progressStep === 1 ? '15%' : ship.progressStep === 2 ? '50%' : ship.progressStep === 3 ? '75%' : '100%';
                  const barColor = ship.status === 'Delivered' ? 'bg-emerald-500' : ship.status === 'Shipped' ? 'bg-amber-500' : ship.status === 'Ready' ? 'bg-purple-500' : 'bg-blue-650';
                  
                  return (
                    <tr 
                      key={ship.id} 
                      onClick={() => handleRowClick(ship)}
                      className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group cursor-pointer"
                    >
                      <td className="px-6 py-4 font-mono font-bold text-indigo-650 dark:text-indigo-400">{ship.id}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3 text-left">
                          <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-900/20 text-indigo-650 dark:text-indigo-400 font-sans font-bold text-xs flex items-center justify-center">
                            {ship.customerInitials}
                          </div>
                          <span className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-650 transition-colors">{ship.customerName}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-700 dark:text-slate-350 font-medium text-left">{ship.destination}</td>
                      <td className="px-6 py-4 text-slate-500 dark:text-slate-400 font-bold text-left">{ship.carrierService}</td>
                      <td className="px-6 py-4 font-mono text-[10px] text-slate-400 dark:text-slate-500 font-bold">{ship.orderId}</td>
                      <td className="px-6 py-4">
                        <div className="space-y-1 w-28">
                          <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            ship.status === 'Delivered' 
                              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-450' 
                              : ship.status === 'Shipped'
                                ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-455'
                                : ship.status === 'Ready'
                                  ? 'bg-purple-50 text-purple-700 dark:bg-purple-950/20 dark:text-purple-450'
                                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                          }`}>
                            {STATUS_LABELS[ship.status]}
                          </span>
                          <div className="h-1 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div className={`h-full ${barColor}`} style={{ width: pct }}></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => {
                              if (confirm(`${ship.id} takip ID'li sevkiyat kaydını silmek ve takibi iptal etmek istediğinizden emin misiniz?`)) {
                                onDeleteShipment(ship.id);
                                if (selectedShip?.id === ship.id) setSelectedShip(null);
                              }
                            }}
                            className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg transition-colors cursor-pointer"
                            title="Sevkiyatı İptal Et/Sil"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}

                {filteredShipments.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-slate-400">
                      <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                      <p className="font-sans font-medium text-sm">Kriterlere uygun sevkiyat bulunamadı.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="px-6 py-4 bg-slate-50/60 dark:bg-slate-850 flex justify-between items-center border-t border-slate-150 dark:border-slate-800">
            <p className="font-sans text-xs font-semibold text-slate-400">
              {totalCount} sevkiyat arasından 1 - {filteredShipments.length} arası gösteriliyor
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

      {/* Detail Slideout Side Panel */}
      {selectedShip && (
        <>
          <div 
            onClick={() => setSelectedShip(null)}
            className="fixed inset-0 bg-slate-950/20 backdrop-blur-xs z-45 transition-opacity"
          ></div>

          <div 
            id="detailPanel"
            className="fixed top-0 right-0 h-full w-[400px] bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl z-50 flex flex-col transform translate-x-0 transition-transform duration-300 text-left"
          >
            {/* Drawer Header */}
            <div className="p-6 border-b border-slate-150 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/40">
              <div>
                <span className="font-mono text-xs font-bold text-slate-400 tracking-wider">Lojistik Sevk ID</span>
                <h3 className="font-sans font-bold text-lg text-slate-900 dark:text-white mt-0.5">{selectedShip.id}</h3>
              </div>
              <button 
                onClick={() => setSelectedShip(null)}
                className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-850 rounded-full text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable details */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Delivery Progress Flow Map */}
              <div className="space-y-4">
                <p className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-wider">Teslimat Süreci</p>
                
                <div className="relative pl-6 space-y-4 border-l-2 border-slate-100 dark:border-slate-855">
                  {/* Step 4 */}
                  <div className="relative">
                    <span className={`absolute -left-[30px] w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center text-[9px] font-bold ${
                      selectedShip.progressStep >= 4 ? 'bg-emerald-500 border-white dark:border-slate-900 text-white shadow-xs' : 'bg-white dark:bg-slate-850 border-slate-300 text-slate-405'
                    }`}>
                      {selectedShip.progressStep >= 4 ? '✓' : '4'}
                    </span>
                    <p className={`font-sans text-xs font-bold ${selectedShip.progressStep >= 4 ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>Başarıyla Teslim Edildi</p>
                    <p className="text-[10px] text-slate-400">Alıcı teslimat paketini doğrudan teslim aldı.</p>
                  </div>

                  {/* Step 3 */}
                  <div className="relative">
                    <span className={`absolute -left-[30px] w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center text-[9px] font-bold ${
                      selectedShip.progressStep >= 3 ? 'bg-indigo-650 border-white dark:border-slate-900 text-white shadow-xs' : 'bg-white dark:bg-slate-855 border-slate-300 text-slate-400'
                    }`}>
                      {selectedShip.progressStep >= 3 ? '✓' : '3'}
                    </span>
                    <p className={`font-sans text-xs font-bold ${selectedShip.progressStep >= 3 ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>Yolda - Dağıtımda</p>
                    <p className="text-[10px] text-slate-400">Atanan araç ve sürücü teslimat rotasında.</p>
                  </div>

                  {/* Step 2 */}
                  <div className="relative">
                    <span className={`absolute -left-[30px] w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center text-[9px] font-bold ${
                      selectedShip.progressStep >= 2 ? 'bg-indigo-650 border-white dark:border-slate-900 text-white shadow-xs' : 'bg-white dark:bg-slate-855 border-slate-300'
                    }`}>
                      {selectedShip.progressStep >= 2 ? '✓' : '2'}
                    </span>
                    <p className={`font-sans text-xs font-bold ${selectedShip.progressStep >= 2 ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>Sevkiyata Hazır</p>
                    <p className="text-[10px] text-slate-400">Kargo tasnif edilerek dağıtım şubesinden çıkışa hazırlandı.</p>
                  </div>

                  {/* Step 1 */}
                  <div className="relative">
                    <span className="absolute -left-[30px] w-4.5 h-4.5 rounded-full border-2 bg-indigo-600 border-white dark:border-slate-900 text-white shadow-xs flex items-center justify-center text-[9px] font-bold">
                      ✓
                    </span>
                    <p className="font-sans text-xs font-bold text-slate-900 dark:text-white">Hazırlanıyor</p>
                    <p className="text-[10px] text-slate-400">Sevkiyat kaydı açıldı, barkod ve etiket işlemleri tamamlanıyor.</p>
                  </div>
                </div>
              </div>

              {/* Transit Simulator Action Card */}
              {selectedShip.progressStep < 4 && (
                <div className="p-4 bg-slate-900 text-white rounded-xl space-y-3 shadow-md">
                  <div className="flex items-center gap-1.5 text-indigo-400 font-bold text-xs">
                    <Compass className="w-4 h-4 animate-spin" />
                    <span>GÖNDERİ DURUM İLERLETİCİ</span>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    Paket adımlarını, araç sevkini ve nihai teslimatı simüle etmek için bu sevkiyatın durumunu ilerletin.
                  </p>
                  <button 
                    onClick={handleSimulateNextStep}
                    className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1 text-white"
                  >
                    <Play className="w-3 h-3 fill-white" />
                    <span>Sonraki Durak Aşamasını Simüle Et</span>
                  </button>
                </div>
              )}

              {/* Driver & vehicle assignment details */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
                <p className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-wider">Sürücü ve Araç Bilgileri</p>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-sans font-bold text-xs text-slate-900 dark:text-white">{selectedShip.driver}</h5>
                    <p className="text-[10px] font-medium text-slate-405 dark:text-slate-400">Atanan Sürücü · Araç: {selectedShip.vehicle}</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-150 dark:border-slate-700 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400 font-medium">
                  <strong>Teslimat Notları:</strong> {selectedShip.notes}
                </div>
              </div>

              {/* Live Tracking Chronological Timeline Logs */}
              <div className="space-y-3">
                <p className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-widest">Detaylı Sevkiyat Geçmişi</p>
                <div className="space-y-4">
                  {selectedShip.timeline.map((log, logIdx) => (
                    <div key={logIdx} className="flex gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-1.5 shrink-0"></div>
                      <div>
                        <p className="font-sans text-xs font-bold text-slate-800 dark:text-slate-200">{log.title}</p>
                        <p className="text-[10px] font-medium text-slate-400 mt-0.5">{log.time}</p>
                        {log.detail && <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{log.detail}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </>
      )}
    </div>
  );
}
