import { createAppStore } from './create-store';

// Create and export the store instance
export const useAppStore = createAppStore();

// Selective state hooks for better performance
export const useAuth = () => useAppStore((state) => ({
  user: state.user,
  isAuthenticated: state.isAuthenticated,
  setUser: state.setUser,
  logout: state.logout,
}));

// export const useCustomers = () => useAppStore((state) => ({
//   customers: state.customers,
//   selectedCustomer: state.selectedCustomer,
//   customersLoading: state.loading,
//   customersError: state.error,
//   loadCustomers: state.loadCustomers,
//   updateCustomer: state.updateCustomer,
//   selectCustomer: state.selectCustomer,
//   clearError: state.clearError,
// }));

export const useInvoices = () => useAppStore((state) => ({
  invoices: state.invoices,
  selectedInvoice: state.selectedInvoice,
  loading: state.loading,
  error: state.error,
  loadInvoices: state.loadInvoices,
  importInvoice: state.importInvoice,
  downloadInvoice: state.downloadInvoice,
  selectInvoice: state.selectInvoice,
  clearError: state.clearError,
}));

export const useUI = () => useAppStore((state) => ({
  globalLoading: state.globalLoading,
  sidebarOpen: state.sidebarOpen,
  currentView: state.currentView,
  notifications: state.notifications,
  setGlobalLoading: state.setGlobalLoading,
  toggleSidebar: state.toggleSidebar,
  setCurrentView: state.setCurrentView,
  addNotification: state.addNotification,
  removeNotification: state.removeNotification,
}));

// Export store types for components
export type { AppStore } from './types';