import type { Invoice, SendInvoiceRequest } from "@/types";
import apiClient from "./api";

/** Extract an array from whatever shape the server's paginated envelope has */
function extractArray<T>(data: unknown): T[] {
  if (Array.isArray(data)) return data as T[];
  if (data && typeof data === 'object') {
    const obj = data as Record<string, unknown>;
    if (Array.isArray(obj['items'])) return obj['items'] as T[];
    if (Array.isArray(obj['data'])) return obj['data'] as T[];
    if (Array.isArray(obj['results'])) return obj['results'] as T[];
  }
  return [];
}

export const invoicesService = {
  getInvoices: async (): Promise<Invoice[]> => {
    const response = await apiClient.get('/invoices');
    return extractArray<Invoice>(response.data);
  },

  getInvoiceById: async (id: string): Promise<Invoice> => {
    const response = await apiClient.get<Invoice>(`/invoices/${id}`);
    return response.data;
  },

  importInvoice: async (file: File): Promise<Invoice> => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await apiClient.post<Invoice>('/invoices/import', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  generatePdf: async (id: string): Promise<Invoice> => {
    const response = await apiClient.post<Invoice>(`/invoices/${id}/pdf`);
    return response.data;
  },

  downloadXml: async (id: string): Promise<Blob> => {
    const response = await apiClient.get(`/invoices/${id}/download/xml`, {
      responseType: 'blob',
    });
    return response.data;
  },

  downloadPdf: async (id: string): Promise<Blob> => {
    const response = await apiClient.get(`/invoices/${id}/download/pdf`, {
      responseType: 'blob',
    });
    return response.data;
  },

  sendInvoice: async (id: string, request: SendInvoiceRequest): Promise<void> => {
    await apiClient.post(`/invoices/${id}/send`, request);
  },
};
