import type { StateCreator } from "zustand";
import type { InvoiceActions, InvoiceState } from "./types";
import { invoicesService } from "@/services";

export const createInvoiceSlice: StateCreator<
  InvoiceState & InvoiceActions,
  [],
  [],
  InvoiceState & InvoiceActions
> = (set) => ({
  // Initial state
  invoices: [],
  selectedInvoice: null,
  loading: false,
  error: null,

  // Actions
  loadInvoices: async () => {
    set({ loading: true, error: null });
    try {
      const invoices = await invoicesService.getInvoices();
      set({ invoices, loading: false });
    } catch (error) {
      set({ 
        error: 'Failed to load invoices', 
        loading: false 
      });
      throw error;
    }
  },

  importInvoice: async (file) => {
    set({ loading: true, error: null });
    try {
      const invoice = await invoicesService.importInvoice({ file });
      set((state) => ({
        invoices: [...state.invoices, invoice],
        loading: false
      }));
      return invoice;
    } catch (error) {
      set({ 
        error: 'Failed to import invoice', 
        loading: false 
      });
      throw error;
    }
  },

  downloadInvoice: async (invoiceNumber) => {
    set({ loading: true, error: null });
    try {
      const blob = await invoicesService.downloadInvoice(invoiceNumber);
      
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `invoice-${invoiceNumber}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      set({ loading: false });
    } catch (error) {
      set({ 
        error: 'Failed to download invoice', 
        loading: false 
      });
      throw error;
    }
  },

  selectInvoice: (invoice) => {
    set({ selectedInvoice: invoice });
  },

  clearError: () => {
    set({ error: null });
  },
});