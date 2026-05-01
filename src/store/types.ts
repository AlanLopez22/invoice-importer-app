import { type Customer, type Invoice, type SendInvoiceRequest, type UpdateCustomerRequest, type User } from '@/types';
import type { InvoiceFilters, InvoiceListParams } from '@/services/invoices-service';

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
}

// Base store state interface
export interface BaseState {
  loading: boolean;
  error: string | null;
}

// Auth store state
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

// Customer store state
export interface CustomerState extends BaseState {
  customers: Customer[];
  selectedCustomer: Customer | null;
}

// Invoice store state
export interface InvoiceState extends BaseState {
  invoices: Invoice[];
  selectedInvoice: Invoice | null;
  totalCount: number;
  page: number;
  pageSize: number;
  sortBy: string;
  sortDesc: boolean;
}

// UI store state
export type Theme = 'light' | 'dark';

export interface UIState {
  globalLoading: boolean;
  sidebarOpen: boolean;
  currentView: string;
  notifications: Notification[];
  theme: Theme;
}

// Store actions interfaces
export interface AuthActions {
  setUser: (user: User | null) => void;
  logout: () => void;
}

export interface CustomerActions {
  loadCustomers: () => Promise<void>;
  updateCustomer: (id: string, request: UpdateCustomerRequest) => Promise<void>;
  selectCustomer: (customer: Customer | null) => void;
  clearError: () => void;
}

export interface InvoiceActions {
  loadInvoices: (params?: InvoiceListParams) => Promise<void>;
  setPage: (page: number) => void;
  setSort: (sortBy: string, sortDesc: boolean) => void;
  importInvoice: (file: File) => Promise<Invoice>;
  generatePdf: (id: string) => Promise<void>;
  downloadXml: (id: string, folioFiscal: string) => Promise<void>;
  downloadPdf: (id: string, folioFiscal: string) => Promise<void>;
  sendInvoice: (id: string, request: SendInvoiceRequest) => Promise<void>;
  selectInvoice: (invoice: Invoice | null) => void;
  clearError: () => void;
}

export type { InvoiceFilters, InvoiceListParams };

export interface UIActions {
  setGlobalLoading: (loading: boolean) => void;
  toggleSidebar: () => void;
  setCurrentView: (view: string) => void;
  addNotification: (notification: Omit<Notification, 'id'>) => void;
  removeNotification: (id: string) => void;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

// Combined store type
export type AppStore = AuthState & AuthActions &
                      CustomerState & CustomerActions &
                      InvoiceState & InvoiceActions &
                      UIState & UIActions;
