export type UserRole = 'admin' | 'manager' | 'staff';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  businessId: string;
  role: UserRole;
}

export interface Business {
  id: string;
  name: string;
  ownerId: string;
  address?: string;
  phone?: string;
  email?: string;
  website?: string;
  logoUrl?: string;
  currency: string;
  vatRegNo?: string;
  defaultVatRate?: number;
  bankDetails?: {
    bankName: string;
    accountName: string;
    accountNumber: string;
    branch: string;
    routingNumber?: string;
  };
  plan: 'free' | 'basic' | 'premium';
  createdAt: any;
}

export interface Product {
  id: string;
  businessId: string;
  name: string;
  sku: string;
  brand?: string;
  unit?: string;
  price: number;
  cost: number;
  stock: number;
  category: string;
  lowStockThreshold: number;
}

export interface InvoiceItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
  total: number;
}

export interface Invoice {
  id: string;
  businessId: string;
  customerId: string;
  customerName: string;
  number: string;
  date: any;
  dueDate: any;
  items: InvoiceItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  vatRate: number;
  vatAmount: number;
  total: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
  notes?: string;
}

export interface Expense {
  id: string;
  businessId: string;
  category: string;
  amount: number;
  date: any;
  description: string;
}

export interface Customer {
  id: string;
  businessId: string;
  name: string;
  email: string;
  phone: string;
  address: string;
}

export interface Supplier {
  id: string;
  businessId: string;
  name: string;
  email: string;
  phone: string;
  address: string;
}

export interface PurchaseItem {
  productId: string;
  name: string;
  quantity: number;
  cost: number;
  total: number;
}

export interface Purchase {
  id: string;
  businessId: string;
  supplierId: string;
  supplierName: string;
  number: string;
  date: any;
  items: PurchaseItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: 'pending' | 'received' | 'cancelled';
  notes?: string;
}
