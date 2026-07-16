export interface CustomerActivity {
  description: string;
  time: string;
  isPrimary: boolean;
}

export interface Customer {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: 'Active' | 'Inactive';
  avatar: string;
  address: string;
  taxOffice: string;
  taxNumber: string;
  createdAt: string;
  recentActivity: CustomerActivity[];
}

export interface QuotationItem {
  productName: string;
  quantity: number;
  unitPrice: number;
  discount: number; // percentage, e.g. 10 for 10%
  taxRate: number;  // percentage, e.g. 18 for 18%
  total: number;
}

export interface Quotation {
  id: string;
  customerName: string;
  customerInitials: string;
  email: string;
  date: string;
  amount: number; // Total amount calculated
  status: 'Draft' | 'Waiting Approval' | 'Approved' | 'Rejected' | 'Expired';
  reason?: string;
  validUntil: string;
  items: QuotationItem[];
}

export interface Order {
  id: string;
  customerName: string;
  customerInitials: string;
  email: string;
  product: string; // Summarized list of products
  quantity: number;
  totalPrice: number;
  status: 'New' | 'Preparing' | 'Waiting Payment' | 'Ready' | 'Shipped' | 'Delivered' | 'Completed' | 'Cancelled';
  priority: 'Low' | 'Medium' | 'High';
  date: string;
  estDeliveryDate: string;
  description: string;
}

export interface Payment {
  id: string;
  customerName: string;
  customerInitials: string;
  email: string;
  amount: number; // Total invoiced/expected
  paidAmount: number;
  remainingAmount: number;
  date: string;
  dueDate: string;
  method: 'Card' | 'Bank' | 'Cash';
  status: 'Paid' | 'Partial' | 'Pending' | 'Overdue';
  orderId: string;
}

export interface ShipmentTimeline {
  title: string;
  time: string;
  detail?: string;
  iconType: 'local_shipping' | 'flight' | 'package_2' | 'check_circle';
}

export interface Shipment {
  id: string;
  carrier: 'FedEx' | 'UPS' | 'DHL';
  carrierService: string;
  customerName: string;
  customerInitials: string;
  destination: string;
  status: 'Preparing' | 'Ready' | 'Shipped' | 'Delivered';
  progressStep: number; // 1 to 4 stepper
  estDelivery: string;
  origin: string;
  driver: string;
  vehicle: string;
  driverAvatar: string;
  notes: string;
  timeline: ShipmentTimeline[];
  orderId: string;
}

export interface ActivityLog {
  id: string;
  user: string;
  role: string;
  action: string;
  timestamp: string;
  category: 'Customer' | 'Quotation' | 'Order' | 'Payment' | 'Shipment';
}

export interface Notification {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'danger';
  read: boolean;
  timestamp: string;
}

export type UserRole = 'Admin' | 'Sales' | 'Accounting' | 'Warehouse';
