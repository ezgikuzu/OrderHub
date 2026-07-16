import { Customer, Quotation, Order, Payment, Shipment, ActivityLog, Notification } from './types';

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: '#CUS-0921',
    name: 'Sarah Jenkins',
    company: 'Apex Dynamics',
    email: 's.jenkins@apexdynamics.com',
    phone: '+1 (555) 012-3456',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150',
    address: '123 Business Way, Suite 100, Innovation District, Austin, TX',
    taxOffice: 'Austin Kuzey Vergi Dairesi',
    taxNumber: 'TX-99882211',
    createdAt: '10 Eki 2023',
    recentActivity: [
      { description: 'Sipariş Verildi #ORD-8924', time: '2 saat önce • 1.200,00 $', isPrimary: true },
      { description: 'Teklif Talebi Oluşturuldu #QT-8892', time: 'Dün • Onaylandı', isPrimary: false }
    ]
  },
  {
    id: '#CUS-0844',
    name: 'Marcus Thorne',
    company: 'Global Logistics Co.',
    email: 'm.thorne@global-log.io',
    phone: '+1 (555) 987-6543',
    status: 'Inactive',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150',
    address: '89 Logistics Blvd, Gateway West, Houston, TX',
    taxOffice: 'Houston Güney Bölgesi',
    taxNumber: 'TX-77443311',
    createdAt: '14 Ağu 2023',
    recentActivity: [
      { description: 'Kargo Alındı #SH-90112', time: '3 gün önce', isPrimary: true },
      { description: 'Hesap fatura detayları güncellendi', time: '4 gün önce', isPrimary: false }
    ]
  },
  {
    id: '#CUS-1102',
    name: 'Elena Rodriguez',
    company: 'Horizon Ventures',
    email: 'elena.r@horizon.com',
    phone: '+1 (555) 246-8135',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&h=150',
    address: '404 Venture Capital Dr, Tech Oasis, San Jose, CA',
    taxOffice: 'Silicon Valley Merkez',
    taxNumber: 'CA-22118833',
    createdAt: '05 Eyl 2023',
    recentActivity: [
      { description: 'Hizmet sözleşmesi imzalandı', time: '1 hafta önce', isPrimary: true },
      { description: 'Destek talebi gönderildi', time: '1 hafta önce • Çözüldü', isPrimary: false }
    ]
  },
  {
    id: '#CUS-0771',
    name: 'David Kim',
    company: 'TechFlow Systems',
    email: 'dkim@techflow.net',
    phone: '+1 (555) 135-7924',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150',
    address: '55 Cascade St, Floor 14, Seattle, WA',
    taxOffice: 'King County Batı',
    taxNumber: 'WA-55449900',
    createdAt: '22 Tem 2023',
    recentActivity: [
      { description: '10 yeni kullanıcı lisansı eklendi', time: '2 gün önce', isPrimary: true },
      { description: 'Fatura Kapatıldı #TXN-4001', time: '5 gün önce • 5.600,00 $', isPrimary: false }
    ]
  }
];

export const INITIAL_QUOTATIONS: Quotation[] = [
  {
    id: 'QT-8892',
    customerName: 'Sarah Jenkins',
    customerInitials: 'SJ',
    email: 's.jenkins@apexdynamics.com',
    date: '24 Eki 2023',
    amount: 12450.00,
    status: 'Approved',
    validUntil: '24 Kas 2023',
    items: [
      { productName: 'Kurumsal Lisans', quantity: 2, unitPrice: 5000.00, discount: 10, taxRate: 18, total: 10620.00 },
      { productName: 'Geliştirici Lisansı', quantity: 3, unitPrice: 500.00, discount: 0, taxRate: 18, total: 1770.00 },
      { productName: 'Bulut Depolama Artı', quantity: 1, unitPrice: 50.00, discount: 0, taxRate: 18, total: 60.00 }
    ]
  },
  {
    id: 'QT-8891',
    customerName: 'Marcus Thorne',
    customerInitials: 'MT',
    email: 'm.thorne@global-log.io',
    date: '23 Eki 2023',
    amount: 8200.00,
    status: 'Waiting Approval',
    validUntil: '23 Kas 2023',
    items: [
      { productName: 'Donanım Paketi', quantity: 2, unitPrice: 3500.00, discount: 5, taxRate: 18, total: 7847.00 },
      { productName: 'Envanter Paketi', quantity: 1, unitPrice: 300.00, discount: 0, taxRate: 18, total: 353.00 }
    ]
  },
  {
    id: 'QT-8890',
    customerName: 'Elena Rodriguez',
    customerInitials: 'ER',
    email: 'elena.r@horizon.com',
    date: '22 Eki 2023',
    amount: 2450.00,
    status: 'Draft',
    validUntil: '22 Kas 2023',
    items: [
      { productName: 'Premium Danışmanlık Saati', quantity: 5, unitPrice: 400.00, discount: 0, taxRate: 18, total: 2360.00 },
      { productName: 'Geliştirici Lisansı', quantity: 1, unitPrice: 76.27, discount: 0, taxRate: 18, total: 90.00 }
    ]
  },
  {
    id: 'QT-8889',
    customerName: 'David Kim',
    customerInitials: 'DK',
    email: 'dkim@techflow.net',
    date: '21 Eki 2023',
    amount: 45000.00,
    status: 'Approved',
    validUntil: '21 Kas 2023',
    items: [
      { productName: 'Kurumsal Lisans', quantity: 9, unitPrice: 5000.00, discount: 11, taxRate: 18, total: 45000.00 }
    ]
  },
  {
    id: 'QT-8888',
    customerName: 'Global Logistics Co.',
    customerInitials: 'GL',
    email: 'ops@global-log.io',
    date: '20 Eki 2023',
    amount: 5500.00,
    status: 'Rejected',
    reason: 'Fiyat, Q4 mali bütçe tahsisini aşıyor.',
    validUntil: '30 Eki 2023',
    items: [
      { productName: 'Özel API Entegrasyonları', quantity: 1, unitPrice: 5000.00, discount: 0, taxRate: 10, total: 5500.00 }
    ]
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: '#ORD-8924',
    customerName: 'Sarah Jenkins',
    customerInitials: 'SJ',
    email: 's.jenkins@apexdynamics.com',
    product: 'Kurumsal Lisans, Geliştirici Lisansı',
    quantity: 5,
    totalPrice: 1200.00,
    status: 'Preparing',
    priority: 'High',
    date: '24 Eki 2023',
    estDeliveryDate: '29 Eki 2023',
    description: 'Özelleştirilmiş yapılandırma dosyalarını ve eğitim kurulumunu sağlayın.'
  },
  {
    id: '#ORD-8923',
    customerName: 'Marcus Thorne',
    customerInitials: 'MT',
    email: 'm.thorne@global-log.io',
    product: 'Bulut Depolama Artı',
    quantity: 1,
    totalPrice: 450.00,
    status: 'Completed',
    priority: 'Medium',
    date: '23 Eki 2023',
    estDeliveryDate: '26 Eki 2023',
    description: 'Standart bulut genişletme katmanı.'
  },
  {
    id: '#ORD-8922',
    customerName: 'Elena Rodriguez',
    customerInitials: 'ER',
    email: 'elena.r@horizon.com',
    product: 'Donanım Paketi',
    quantity: 5,
    totalPrice: 2850.00,
    status: 'Waiting Payment',
    priority: 'High',
    date: '22 Eki 2023',
    estDeliveryDate: '30 Eki 2023',
    description: 'Fatura depozitosu onaylandıktan sonra sevkiyat gönderimini doğrulayın.'
  },
  {
    id: '#ORD-8921',
    customerName: 'David Kim',
    customerInitials: 'DK',
    email: 'dkim@techflow.net',
    product: 'Geliştirici Lisansı',
    quantity: 1,
    totalPrice: 120.00,
    status: 'Cancelled',
    priority: 'Low',
    date: '21 Eki 2023',
    estDeliveryDate: '25 Eki 2023',
    description: 'Çift sipariş düzeltmesi nedeniyle iptal edildi.'
  }
];

export const INITIAL_PAYMENTS: Payment[] = [
  {
    id: 'TXN-4001',
    customerName: 'Sarah Jenkins',
    customerInitials: 'SJ',
    email: 's.jenkins@apexdynamics.com',
    amount: 1200.00,
    paidAmount: 600.00,
    remainingAmount: 600.00,
    date: '24 Eki 2023',
    dueDate: '10 Kas 2023',
    method: 'Card',
    status: 'Partial',
    orderId: '#ORD-8924'
  },
  {
    id: 'TXN-4002',
    customerName: 'Marcus Thorne',
    customerInitials: 'MT',
    email: 'm.thorne@global-log.io',
    amount: 450.00,
    paidAmount: 450.00,
    remainingAmount: 0.00,
    date: '23 Eki 2023',
    dueDate: '30 Eki 2023',
    method: 'Bank',
    status: 'Paid',
    orderId: '#ORD-8923'
  },
  {
    id: 'TXN-4003',
    customerName: 'Elena Rodriguez',
    customerInitials: 'ER',
    email: 'elena.r@horizon.com',
    amount: 2850.00,
    paidAmount: 0.00,
    remainingAmount: 2850.00,
    date: '22 Eki 2023',
    dueDate: '05 Kas 2023',
    method: 'Bank',
    status: 'Pending',
    orderId: '#ORD-8922'
  }
];

export const INITIAL_SHIPMENTS: Shipment[] = [
  {
    id: '#SH-90112',
    carrier: 'FedEx',
    carrierService: 'FedEx Ground',
    customerName: 'Sarah Jenkins',
    customerInitials: 'SJ',
    destination: 'Austin, TX',
    status: 'Preparing',
    progressStep: 1,
    estDelivery: '29 Eki 2023',
    origin: 'Batı Dağıtım Merkezi',
    driver: 'Marcus Thorne',
    vehicle: 'Transit Van V-12',
    driverAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150',
    notes: 'Kapı Şifresi: *4488. Resepsiyona bırakın.',
    timeline: [
      { title: 'Barkod Oluşturuldu', time: '24 Eki 2023 • Barkod yazdırıldı ve paket oluşturuldu.', iconType: 'package_2' }
    ],
    orderId: '#ORD-8924'
  },
  {
    id: '#SH-90113',
    carrier: 'UPS',
    carrierService: 'UPS Next Day',
    customerName: 'Marcus Thorne',
    customerInitials: 'MT',
    destination: 'Houston, TX',
    status: 'Delivered',
    progressStep: 4,
    estDelivery: '26 Eki 2023',
    origin: 'Houston Dağıtım Merkezi',
    driver: 'Marcus Thorne',
    vehicle: 'Sprinter 405X',
    driverAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150',
    notes: 'Ön kapıya teslim edildi.',
    timeline: [
      { title: 'Başarıyla Teslim Edildi', time: '26 Eki 2023 • Alıcıya teslim edildi.', iconType: 'check_circle' },
      { title: 'Dağıtıma Çıktı', time: '26 Eki 2023 • Yerel dağıtım için yola çıktı.', iconType: 'local_shipping' },
      { title: 'Bölgesel Dağıtım Merkezi', time: '25 Eki 2023 • Merkeze ulaştı.', iconType: 'local_shipping' },
      { title: 'Barkod Yazdırıldı ve Paketlendi', time: '23 Eki 2023 • Barkod yazdırıldı.', iconType: 'package_2' }
    ],
    orderId: '#ORD-8923'
  }
];

export const INITIAL_ACTIVITIES: ActivityLog[] = [
  { id: '1', user: 'Alex Rivera', role: 'Admin', action: 'Müşteri Sarah Jenkins oluşturuldu', timestamp: '2 saat önce', category: 'Customer' },
  { id: '2', user: 'Alex Rivera', role: 'Admin', action: 'QT-8892 numaralı teklif onaylandı', timestamp: '3 saat önce', category: 'Quotation' },
  { id: '3', user: 'Emma Stone', role: 'Accounting', action: '#ORD-8924 için 600,00 $ kısmi ödeme kaydedildi', timestamp: 'Dün', category: 'Payment' }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: 'n1', message: 'Sarah Jenkins tarafından yeni #ORD-8924 siparişi verildi', type: 'success', read: false, timestamp: '2 saat önce' },
  { id: 'n2', message: '#ORD-8924 için 600,00 $ ödeme alındı', type: 'info', read: false, timestamp: '1 saat önce' },
  { id: 'n3', message: '#ORD-8922 numaralı fatura onay bekliyor', type: 'warning', read: true, timestamp: '1 gün önce' }
];
