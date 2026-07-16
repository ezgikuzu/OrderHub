import { useState, useEffect } from 'react';
import { Check, AlertTriangle, AlertCircle, Info } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import CreateNewModal from './components/CreateNewModal';
import LoginView, { LOGIN_USERS } from './components/LoginView';

// Entity tab views
import DashboardView from './components/DashboardView';
import CustomersView from './components/CustomersView';
import QuotationsView from './components/QuotationsView';
import OrdersView from './components/OrdersView';
import PaymentsView from './components/PaymentsView';
import DeliveriesView from './components/DeliveriesView';
import CalendarView from './components/CalendarView';
import ReportingView from './components/ReportingView';
import ActivityLogView from './components/ActivityLogView';
import SettingsView from './components/SettingsView';
import SupportView from './components/SupportView';

// Models & data
import { Customer, Quotation, Order, Payment, Shipment, ActivityLog, Notification, UserRole } from './types';
import { 
  INITIAL_CUSTOMERS, 
  INITIAL_QUOTATIONS, 
  INITIAL_ORDERS, 
  INITIAL_PAYMENTS, 
  INITIAL_SHIPMENTS,
  INITIAL_ACTIVITIES,
  INITIAL_NOTIFICATIONS
} from './data';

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

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [activeRole, setActiveRole] = useState<UserRole>('Admin');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  const [alertState, setAlertState] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'danger';
  }>({
    isOpen: false,
    title: '',
    message: '',
    type: 'info'
  });

  const showAlert = (message: string, type: 'info' | 'success' | 'warning' | 'danger' = 'info', title: string = 'Bildirim') => {
    setAlertState({
      isOpen: true,
      title,
      message,
      type
    });
  };

  // States with LocalStorage fallback for true persistence
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Toggle Dark/Light class on html element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Load initial data from LocalStorage or Fallbacks
  useEffect(() => {
    const cachedCustomers = localStorage.getItem('orderflow_customers');
    const cachedQuotations = localStorage.getItem('orderflow_quotations');
    const cachedOrders = localStorage.getItem('orderflow_orders');
    const cachedPayments = localStorage.getItem('orderflow_payments');
    const cachedShipments = localStorage.getItem('orderflow_shipments');
    const cachedActivities = localStorage.getItem('orderflow_activities');
    const cachedNotifications = localStorage.getItem('orderflow_notifications');
    const cachedRole = localStorage.getItem('orderflow_role');
    const cachedTheme = localStorage.getItem('orderflow_theme');
    const cachedLoggedIn = localStorage.getItem('orderflow_logged_in');

    if (cachedCustomers) setCustomers(JSON.parse(cachedCustomers));
    else {
      setCustomers(INITIAL_CUSTOMERS);
      localStorage.setItem('orderflow_customers', JSON.stringify(INITIAL_CUSTOMERS));
    }

    if (cachedQuotations) setQuotations(JSON.parse(cachedQuotations));
    else {
      setQuotations(INITIAL_QUOTATIONS);
      localStorage.setItem('orderflow_quotations', JSON.stringify(INITIAL_QUOTATIONS));
    }

    if (cachedOrders) setOrders(JSON.parse(cachedOrders));
    else {
      setOrders(INITIAL_ORDERS);
      localStorage.setItem('orderflow_orders', JSON.stringify(INITIAL_ORDERS));
    }

    if (cachedPayments) setPayments(JSON.parse(cachedPayments));
    else {
      setPayments(INITIAL_PAYMENTS);
      localStorage.setItem('orderflow_payments', JSON.stringify(INITIAL_PAYMENTS));
    }

    if (cachedShipments) setShipments(JSON.parse(cachedShipments));
    else {
      setShipments(INITIAL_SHIPMENTS);
      localStorage.setItem('orderflow_shipments', JSON.stringify(INITIAL_SHIPMENTS));
    }

    if (cachedActivities) setActivities(JSON.parse(cachedActivities));
    else {
      setActivities(INITIAL_ACTIVITIES);
      localStorage.setItem('orderflow_activities', JSON.stringify(INITIAL_ACTIVITIES));
    }

    if (cachedNotifications) setNotifications(JSON.parse(cachedNotifications));
    else {
      setNotifications(INITIAL_NOTIFICATIONS);
      localStorage.setItem('orderflow_notifications', JSON.stringify(INITIAL_NOTIFICATIONS));
    }

    if (cachedRole) setActiveRole(cachedRole as UserRole);
    if (cachedTheme) setDarkMode(cachedTheme === 'dark');
    if (cachedLoggedIn) setIsLoggedIn(cachedLoggedIn === 'true');
  }, []);

  // Save changes helpers
  const saveCustomers = (updated: Customer[]) => {
    setCustomers(updated);
    localStorage.setItem('orderflow_customers', JSON.stringify(updated));
  };

  const saveQuotations = (updated: Quotation[]) => {
    setQuotations(updated);
    localStorage.setItem('orderflow_quotations', JSON.stringify(updated));
  };

  const saveOrders = (updated: Order[]) => {
    setOrders(updated);
    localStorage.setItem('orderflow_orders', JSON.stringify(updated));
  };

  const savePayments = (updated: Payment[]) => {
    setPayments(updated);
    localStorage.setItem('orderflow_payments', JSON.stringify(updated));
  };

  const saveShipments = (updated: Shipment[]) => {
    setShipments(updated);
    localStorage.setItem('orderflow_shipments', JSON.stringify(updated));
  };

  const saveActivities = (updated: ActivityLog[]) => {
    setActivities(updated);
    localStorage.setItem('orderflow_activities', JSON.stringify(updated));
  };

  const saveNotifications = (updated: Notification[]) => {
    setNotifications(updated);
    localStorage.setItem('orderflow_notifications', JSON.stringify(updated));
  };

  const handleRoleChange = (role: UserRole, checkLoginRedirect: boolean = true) => {
    // If switching role while logged in, log out to require password for new role
    if (checkLoginRedirect && isLoggedIn && role !== activeRole) {
      setIsLoggedIn(false);
      localStorage.setItem('orderflow_logged_in', 'false');
    }
    setActiveRole(role);
    localStorage.setItem('orderflow_role', role);
    // Auto shift active view if current role has no access
    if (role === 'Sales' && !['dashboard', 'customers', 'quotations', 'orders', 'calendar'].includes(activeTab)) {
      setActiveTab('dashboard');
    } else if (role === 'Accounting' && !['dashboard', 'customers', 'payments', 'orders', 'calendar', 'reports'].includes(activeTab)) {
      setActiveTab('dashboard');
    } else if (role === 'Warehouse' && !['dashboard', 'orders', 'deliveries'].includes(activeTab)) {
      setActiveTab('dashboard');
    }
  };

  const handleThemeChange = (dark: boolean) => {
    setDarkMode(dark);
    localStorage.setItem('orderflow_theme', dark ? 'dark' : 'light');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.setItem('orderflow_logged_in', 'false');
    const userObj = LOGIN_USERS.find(u => u.role === activeRole);
    const userName = userObj ? userObj.name : activeRole;
    logSystemActivity(`${userName} çalışma alanından çıkış yaptı`, 'Customer');
    pushSystemNotification(`Güvenli çıkış yapıldı.`, 'info');
  };

  const logSystemActivity = (actionText: string, category: ActivityLog['category']) => {
    const newLog: ActivityLog = {
      id: `ACT-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      user: activeRole === 'Admin' ? 'Alex Rivera' : activeRole === 'Sales' ? 'Sarah Jenkins' : activeRole === 'Accounting' ? 'Emma Stone' : 'Marcus Thorne',
      role: activeRole,
      action: actionText,
      timestamp: 'Az önce',
      category
    };
    // Fetch fresh activities from localstorage if possible, or append to current state
    const cached = localStorage.getItem('orderflow_activities');
    const currentList = cached ? JSON.parse(cached) : activities;
    saveActivities([newLog, ...currentList]);
  };

  const pushSystemNotification = (message: string, type: Notification['type'] = 'info') => {
    const cached = localStorage.getItem('orderflow_notifications');
    const currentList = cached ? JSON.parse(cached) : notifications;
    const newNotif: Notification = {
      id: `NOT-${Date.now()}`,
      message,
      type,
      read: false,
      timestamp: 'Az önce'
    };
    saveNotifications([newNotif, ...currentList]);
  };

  // State modification actions

  // 1. Customers
  const handleAddCustomer = (newCustomer: Customer) => {
    saveCustomers([newCustomer, ...customers]);
    logSystemActivity(`${newCustomer.name} (${newCustomer.company}) için yeni müşteri profili oluşturuldu`, 'Customer');
    pushSystemNotification(`Yeni müşteri kaydedildi: ${newCustomer.name}`, 'success');
  };
  
  const handleDeleteCustomer = (id: string) => {
    const name = customers.find(c => c.id === id)?.name || id;
    saveCustomers(customers.filter(c => c.id !== id));
    logSystemActivity(`Müşteri profili silindi: ${name}`, 'Customer');
    pushSystemNotification(`Müşteri silindi: ${name}`, 'warning');
  };

  const handleEditCustomer = (updatedCustomer: Customer) => {
    saveCustomers(customers.map(c => c.id === updatedCustomer.id ? updatedCustomer : c));
    logSystemActivity(`Müşteri profili güncellendi: ${updatedCustomer.name}`, 'Customer');
  };

  // 2. Quotations
  const handleAddQuotation = (newQuo: Quotation) => {
    saveQuotations([newQuo, ...quotations]);
    logSystemActivity(`${newQuo.customerName} için ${newQuo.id} numaralı Teklif oluşturuldu - Toplam: $${newQuo.amount.toLocaleString()}`, 'Quotation');
    pushSystemNotification(`${newQuo.id} teklifi $${newQuo.amount.toLocaleString()} tutarında oluşturuldu`, 'info');
  };

  const handleDeleteQuotation = (id: string) => {
    saveQuotations(quotations.filter(q => q.id !== id));
    logSystemActivity(`Teklif silindi: ${id}`, 'Quotation');
    pushSystemNotification(`Teklif silindi: ${id}`, 'warning');
  };

  const handleUpdateQuotationStatus = (id: string, status: Quotation['status'], reason?: string) => {
    saveQuotations(quotations.map(q => q.id === id ? { ...q, status, reason } : q));
    logSystemActivity(`${id} numaralı teklif durumu "${STATUS_LABELS[status] || status}" olarak güncellendi`, 'Quotation');
    pushSystemNotification(`${id} numaralı teklif durumu "${STATUS_LABELS[status] || status}" olarak güncellendi`, status === 'Approved' ? 'success' : status === 'Rejected' ? 'danger' : 'info');
  };

  // 3. Orders
  const handleAddOrder = (newOrd: Order) => {
    saveOrders([newOrd, ...orders]);
    logSystemActivity(`${newOrd.customerName} için ${newOrd.id} numaralı Sipariş oluşturuldu - Toplam: $${newOrd.totalPrice.toLocaleString()}`, 'Order');
    pushSystemNotification(`${newOrd.id} numaralı sipariş başarıyla oluşturuldu`, 'success');
  };

  const handleDeleteOrder = (id: string) => {
    saveOrders(orders.filter(o => o.id !== id));
    logSystemActivity(`Sipariş kaydı iptal edildi/silindi: ${id}`, 'Order');
    pushSystemNotification(`Sipariş silindi: ${id}`, 'warning');
  };

  const handleUpdateOrderStatus = (id: string, status: Order['status']) => {
    saveOrders(orders.map(o => o.id === id ? { ...o, status } : o));
    logSystemActivity(`${id} numaralı sipariş durumu "${STATUS_LABELS[status] || status}" olarak güncellendi`, 'Order');
    pushSystemNotification(`${id} numaralı sipariş "${STATUS_LABELS[status] || status}" durumuna geçti`, 'info');
  };

  // 4. Payments
  const handleAddPayment = (newPay: Payment) => {
    savePayments([newPay, ...payments]);
    logSystemActivity(`${newPay.id} (${newPay.customerName}) için ödeme cari kayıtları oluşturuldu`, 'Payment');
  };

  const handleDeletePayment = (id: string) => {
    savePayments(payments.filter(p => p.id !== id));
    logSystemActivity(`Ödeme işlem detayları silindi: ${id}`, 'Payment');
  };

  const handleUpdatePaymentStatus = (id: string, status: Payment['status']) => {
    savePayments(payments.map(p => p.id === id ? { ...p, status } : p));
    logSystemActivity(`${id} numaralı ödeme işlem durumu "${STATUS_LABELS[status] || status}" olarak güncellendi`, 'Payment');
  };

  const handleRecordPaymentDetails = (id: string, paidAmount: number) => {
    savePayments(payments.map(p => {
      if (p.id === id) {
        const total = p.amount;
        const newPaid = Math.min(total, p.paidAmount + paidAmount);
        const remaining = total - newPaid;
        const newStatus: Payment['status'] = remaining === 0 ? 'Paid' : newPaid > 0 ? 'Partial' : 'Pending';

        logSystemActivity(`${p.id} numaralı işlem için $${paidAmount.toLocaleString()} ödeme kaydedildi. Durum: ${STATUS_LABELS[newStatus]}`, 'Payment');
        pushSystemNotification(`${p.id} için $${paidAmount.toLocaleString()} tutarında ödeme tahsil edildi`, 'success');

        return {
          ...p,
          paidAmount: newPaid,
          remainingAmount: remaining,
          status: newStatus
        };
      }
      return p;
    }));
  };

  // 5. Shipments (Deliveries)
  const handleAddShipment = (newShip: Shipment) => {
    saveShipments([newShip, ...shipments]);
    logSystemActivity(`${newShip.id} (${newShip.customerName}) için sevk dağıtımı planlandı`, 'Shipment');
  };

  const handleDeleteShipment = (id: string) => {
    saveShipments(shipments.filter(s => s.id !== id));
    logSystemActivity(`Sevkiyat kaydı silindi: ${id}`, 'Shipment');
  };

  const handleUpdateShipmentStatus = (id: string, status: Shipment['status'], progressStep: number, timelineItem?: any) => {
    saveShipments(shipments.map(s => {
      if (s.id === id) {
        const newTimeline = timelineItem ? [timelineItem, ...s.timeline] : s.timeline;
        
        logSystemActivity(`${id} numaralı sevkiyat durumu "${STATUS_LABELS[status] || status}" aşamasına ilerletildi`, 'Shipment');
        pushSystemNotification(`${id} numaralı sevkiyat durumu "${STATUS_LABELS[status] || status}" olarak güncellendi`, status === 'Delivered' ? 'success' : 'info');

        // Automatically sync Order Status based on shipment advances
        if (s.orderId) {
          if (status === 'Shipped') {
            handleUpdateOrderStatus(s.orderId, 'Shipped');
          } else if (status === 'Delivered') {
            handleUpdateOrderStatus(s.orderId, 'Delivered');
          } else if (status === 'Ready') {
            handleUpdateOrderStatus(s.orderId, 'Ready');
          }
        }

        return {
          ...s,
          status,
          progressStep,
          timeline: newTimeline
        };
      }
      return s;
    }));
  };

  // Pipeline Flow Actions: APPROVED QUOTATION TO LIVE ORDER CONVERSION
  const handleConvertQuotationToOrder = (quotationId: string) => {
    const quo = quotations.find(q => q.id === quotationId);
    if (!quo) return;

    // 1. Mark quote approved
    handleUpdateQuotationStatus(quo.id, 'Approved');

    // 2. Generate Order ID & create Order
    const ordId = `#ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const productNames = quo.items.map(item => item.productName).join(', ');
    const quantityCount = quo.items.reduce((sum, item) => sum + item.quantity, 0);

    const newOrder: Order = {
      id: ordId,
      customerName: quo.customerName,
      customerInitials: quo.customerInitials,
      email: quo.email,
      product: productNames || 'Danışmanlık Paketi',
      quantity: quantityCount || 1,
      totalPrice: quo.amount,
      status: 'New',
      priority: 'Medium',
      date: new Date().toLocaleDateString('tr-TR', { month: 'short', day: 'numeric', year: 'numeric' }),
      estDeliveryDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('tr-TR', { month: 'short', day: 'numeric', year: 'numeric' }),
      description: `Onaylanmış ${quo.id} numaralı Tekliften otomatik olarak dönüştürüldü.`
    };
    saveOrders([newOrder, ...orders]);
    logSystemActivity(`${quo.id} teklifi, aktif müşteri Siparişine (${ordId}) dönüştürüldü - Toplam: $${quo.amount.toLocaleString()}`, 'Order');

    // 3. Create invoice/payment ledger
    const payId = `TXN-${Math.floor(40000 + Math.random() * 10000)}`;
    const newPayment: Payment = {
      id: payId,
      customerName: quo.customerName,
      customerInitials: quo.customerInitials,
      email: quo.email,
      amount: quo.amount,
      paidAmount: 0,
      remainingAmount: quo.amount,
      date: new Date().toLocaleDateString('tr-TR', { month: 'short', day: 'numeric', year: 'numeric' }),
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString('tr-TR', { month: 'short', day: 'numeric', year: 'numeric' }),
      method: 'Bank',
      status: 'Pending',
      orderId: ordId
    };
    savePayments([newPayment, ...payments]);

    // 4. Create dispatch record
    const shipId = `#SH-${Math.floor(90000 + Math.random() * 10000)}`;
    const newShipment: Shipment = {
      id: shipId,
      carrier: 'FedEx',
      carrierService: 'FedEx Ground',
      customerName: quo.customerName,
      customerInitials: quo.customerInitials,
      destination: 'Ankara, TR', // default target city
      status: 'Preparing',
      progressStep: 1,
      estDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('tr-TR', { month: 'short', day: 'numeric', year: 'numeric' }),
      origin: 'Ankara Transfer Merkezi',
      driver: 'Marcus Thorne',
      vehicle: 'Transit Dağıtım Aracı V-12',
      driverAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150',
      notes: 'Standart adrese teslimat kuralları geçerlidir.',
      timeline: [
        {
          title: 'Barkod Yazdırıldı ve Paketlendi',
          time: `${new Date().toLocaleDateString('tr-TR', { month: 'short', day: 'numeric', year: 'numeric' })} • Barkod yazdırıldı ve paket hazırlandı.`,
          iconType: 'package_2'
        }
      ],
      orderId: ordId
    };
    saveShipments([newShipment, ...shipments]);

    pushSystemNotification(`${quo.id} teklifi başarıyla Siparişe (${ordId}) dönüştürüldü`, 'success');
  };

  const handleMarkNotificationRead = (id: string) => {
    saveNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleClearAllNotifications = () => {
    saveNotifications([]);
  };

  // Reset search when active tab changes
  useEffect(() => {
    setSearchTerm('');
  }, [activeTab]);

  // Determine dynamic top header search placeholder based on active view
  const getSearchPlaceholder = () => {
    switch (activeTab) {
      case 'dashboard':
        return 'Analizlerde ara...';
      case 'customers':
        return 'Müşteri adı, şirket veya e-posta ile ara...';
      case 'quotations':
        return 'Teklif yetkilisi veya teklif numarasına göre ara...';
      case 'orders':
        return 'Sipariş ID, ürün veya duruma göre ara...';
      case 'payments':
        return 'Ödeme ID veya müşteri adına göre ara...';
      case 'deliveries':
        return 'Gönderi takip ID veya teslimat konumuna göre ara...';
      case 'activity_logs':
        return 'Aktivite veya personel adına göre ara...';
      default:
        return 'Aramak için yazın...';
    }
  };

  const handleTabTransition = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isLoggedIn) {
    return (
      <LoginView 
        onLogin={(role) => {
          setIsLoggedIn(true);
          localStorage.setItem('orderflow_logged_in', 'true');
          handleRoleChange(role, false);
          // Log login activity
          const userObj = LOGIN_USERS.find(u => u.role === role);
          const userName = userObj ? userObj.name : role;
          logSystemActivity(`${userName} çalışma alanına ${ROLE_LABELS[role as keyof typeof ROLE_LABELS] || role} olarak giriş yaptı`, 'Customer');
          pushSystemNotification(`${userName} başarıyla giriş yaptı.`, 'success');
        }}
        preSelectedRole={activeRole}
        darkMode={darkMode}
        onThemeChange={handleThemeChange}
      />
    );
  }

  return (
    <div className={`min-h-screen flex ${darkMode ? 'dark bg-slate-955 text-slate-100' : 'bg-[#f8fafc] text-slate-800'}`}>
      {/* Left Sidebar Menu */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={handleTabTransition} 
        onCreateNewClick={() => setIsModalOpen(true)}
        activeRole={activeRole}
        showAlert={showAlert}
      />

      {/* Main Content Layout Body */}
      <div className="flex-1 pl-[280px] pt-16 flex flex-col min-w-0">
        
        {/* Dynamic Top Bar Navigation */}
        <Header 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm} 
          placeholderText={getSearchPlaceholder()}
          activeRole={activeRole}
          onRoleChange={handleRoleChange}
          darkMode={darkMode}
          onThemeChange={handleThemeChange}
          notifications={notifications}
          onMarkRead={handleMarkNotificationRead}
          onClearAll={handleClearAllNotifications}
          onLogout={handleLogout}
          showAlert={showAlert}
        />

        {/* Workspace Canvas Container */}
        <main className="p-8 flex-1 overflow-y-auto max-w-7xl w-full mx-auto animate-in fade-in duration-300">
          
          {activeTab === 'dashboard' && (
            <DashboardView 
              customers={customers} 
              orders={orders} 
              payments={payments} 
              shipments={shipments}
              quotations={quotations}
              activities={activities}
              onNavigate={handleTabTransition}
            />
          )}

          {activeTab === 'customers' && (
            <CustomersView 
              customers={customers} 
              orders={orders}
              payments={payments}
              onDeleteCustomer={handleDeleteCustomer}
              onEditCustomer={handleEditCustomer}
              onAddNewClick={() => setIsModalOpen(true)}
              searchTerm={searchTerm}
              showAlert={showAlert}
            />
          )}

          {activeTab === 'quotations' && (
            <QuotationsView 
              quotations={quotations} 
              onDeleteQuotation={handleDeleteQuotation}
              onUpdateQuotationStatus={handleUpdateQuotationStatus}
              onConvertQuotation={handleConvertQuotationToOrder}
              onAddNewClick={() => setIsModalOpen(true)}
              searchTerm={searchTerm}
              showAlert={showAlert}
            />
          )}

          {activeTab === 'orders' && (
            <OrdersView 
              orders={orders} 
              onDeleteOrder={handleDeleteOrder}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onAddNewClick={() => setIsModalOpen(true)}
              searchTerm={searchTerm}
              showAlert={showAlert}
            />
          )}

          {activeTab === 'payments' && (
            <PaymentsView 
              payments={payments} 
              onDeletePayment={handleDeletePayment}
              onUpdatePaymentStatus={handleUpdatePaymentStatus}
              onRecordPaymentDetails={handleRecordPaymentDetails}
              onAddNewClick={() => setIsModalOpen(true)}
              searchTerm={searchTerm}
              showAlert={showAlert}
            />
          )}

          {activeTab === 'deliveries' && (
            <DeliveriesView 
              shipments={shipments} 
              onDeleteShipment={handleDeleteShipment}
              onUpdateShipmentStatus={handleUpdateShipmentStatus}
              onAddNewClick={() => setIsModalOpen(true)}
              searchTerm={searchTerm}
              showAlert={showAlert}
            />
          )}

          {activeTab === 'calendar' && (
            <CalendarView 
              orders={orders}
              payments={payments}
              shipments={shipments}
              quotations={quotations}
            />
          )}

          {activeTab === 'reports' && (
            <ReportingView 
              orders={orders}
              payments={payments}
              quotations={quotations}
              customers={customers}
            />
          )}

          {activeTab === 'activity_logs' && (
            <ActivityLogView 
              activities={activities}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsView 
              activeRole={activeRole}
              showAlert={showAlert}
            />
          )}

          {activeTab === 'support' && (
            <SupportView 
              activeRole={activeRole}
              showAlert={showAlert}
            />
          )}

        </main>
      </div>

      {/* Persistent global Modal Popup for Quick-Creates */}
      <CreateNewModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddCustomer={handleAddCustomer}
        onAddQuotation={handleAddQuotation}
        onAddOrder={handleAddOrder}
        onAddPayment={handleAddPayment}
        onAddShipment={handleAddShipment}
        customers={customers}
        orders={orders}
        showAlert={showAlert}
      />

      {/* Styled Custom Alert Modal Dialog Overlay */}
      {alertState.isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200" 
            onClick={() => setAlertState(prev => ({ ...prev, isOpen: false }))}
          ></div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-2xl max-w-sm w-full relative z-[101] animate-in scale-in duration-200 text-center space-y-4">
            <div className={`w-12 h-12 rounded-full mx-auto flex items-center justify-center ${
              alertState.type === 'success' ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400' :
              alertState.type === 'warning' ? 'bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400' :
              alertState.type === 'danger' ? 'bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-455' :
              'bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400'
            }`}>
              {alertState.type === 'success' && <Check className="w-5 h-5" />}
              {alertState.type === 'warning' && <AlertTriangle className="w-5 h-5" />}
              {alertState.type === 'danger' && <AlertCircle className="w-5 h-5" />}
              {alertState.type === 'info' && <Info className="w-5 h-5" />}
            </div>
            <div className="space-y-2">
              <h4 className="font-sans font-extrabold text-base text-slate-900 dark:text-white leading-snug">{alertState.title}</h4>
              <p className="font-sans text-xs font-semibold text-slate-500 dark:text-slate-400 leading-relaxed whitespace-pre-line">{alertState.message}</p>
            </div>
            <button
              onClick={() => setAlertState(prev => ({ ...prev, isOpen: false }))}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white rounded-xl font-semibold text-sm transition-all duration-200 cursor-pointer shadow-sm"
            >
              Tamam
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
