import { useShallow } from 'zustand/react/shallow';
import { createAppStore } from './create-store';

// Create and export the store instance
export const useAppStore = createAppStore();

// Selective state hooks — useShallow performs shallow equality so selectors
// that return plain objects don't cause infinite re-renders in React 19 / Zustand v5.
export const useAuth = () => useAppStore(useShallow((state) => ({
  user: state.user,
  isAuthenticated: state.isAuthenticated,
  setUser: state.setUser,
  logout: state.logout,
})));

export const useInvoices = () => useAppStore(useShallow((state) => ({
  invoices: state.invoices,
  selectedInvoice: state.selectedInvoice,
  loading: state.loading,
  error: state.error,
  loadInvoices: state.loadInvoices,
  importInvoice: state.importInvoice,
  generatePdf: state.generatePdf,
  downloadXml: state.downloadXml,
  downloadPdf: state.downloadPdf,
  sendInvoice: state.sendInvoice,
  selectInvoice: state.selectInvoice,
  clearError: state.clearError,
})));

export const useUI = () => useAppStore(useShallow((state) => ({
  globalLoading: state.globalLoading,
  sidebarOpen: state.sidebarOpen,
  currentView: state.currentView,
  notifications: state.notifications,
  theme: state.theme,
  setGlobalLoading: state.setGlobalLoading,
  toggleSidebar: state.toggleSidebar,
  setCurrentView: state.setCurrentView,
  addNotification: state.addNotification,
  removeNotification: state.removeNotification,
  toggleTheme: state.toggleTheme,
  setTheme: state.setTheme,
})));

// Export store types for components
export type { AppStore } from './types';
