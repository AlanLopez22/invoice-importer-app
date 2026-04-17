import type { StateCreator } from "zustand";
import type { InvoiceActions, InvoiceState } from "./types";
import { invoicesService } from "@/services";
import type { SendInvoiceRequest } from "@/types";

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
      set({ error: 'Failed to load invoices', loading: false });
      throw error;
    }
  },

  importInvoice: async (file) => {
    set({ loading: true, error: null });
    try {
      const invoice = await invoicesService.importInvoice(file);
      set((state) => ({
        invoices: [invoice, ...state.invoices],
        loading: false,
      }));
      return invoice;
    } catch (error) {
      set({ error: 'Failed to import invoice', loading: false });
      throw error;
    }
  },

  generatePdf: async (id) => {
    set({ loading: true, error: null });
    try {
      const updated = await invoicesService.generatePdf(id);
      set((state) => ({
        invoices: state.invoices.map((inv) =>
          inv.id === id ? { ...inv, pdfStorageKey: updated.pdfStorageKey } : inv
        ),
        loading: false,
      }));
    } catch (error) {
      set({ error: 'Failed to generate PDF', loading: false });
      throw error;
    }
  },

  downloadXml: async (id, folioFiscal) => {
    set({ loading: true, error: null });
    try {
      const blob = await invoicesService.downloadXml(id);
      triggerDownload(blob, `CFDI_${folioFiscal}.xml`);
      set({ loading: false });
    } catch (error) {
      set({ error: 'Failed to download XML', loading: false });
      throw error;
    }
  },

  downloadPdf: async (id, folioFiscal) => {
    set({ loading: true, error: null });
    try {
      const blob = await invoicesService.downloadPdf(id);
      triggerDownload(blob, `CFDI_${folioFiscal}.pdf`);
      set({ loading: false });
    } catch (error) {
      set({ error: 'Failed to download PDF', loading: false });
      throw error;
    }
  },

  sendInvoice: async (id, request: SendInvoiceRequest) => {
    set({ loading: true, error: null });
    try {
      await invoicesService.sendInvoice(id, request);
      set({ loading: false });
    } catch (error) {
      set({ error: 'Failed to send invoice', loading: false });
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

function triggerDownload(blob: Blob, filename: string) {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
}
