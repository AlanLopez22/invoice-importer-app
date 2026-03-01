import type { ApiResponse, ImportInvoiceRequest, Invoice } from "@/types";
import apiClient from "./api";

export const invoicesService = {
  // Get all invoices
  getInvoices: async (): Promise<Invoice[]> => {
    const response = await apiClient.get<ApiResponse<Invoice[]>>('/invoices');
    return response.data.data;
  },

  // Import invoice from XML
  importInvoice: async (request: ImportInvoiceRequest): Promise<Invoice> => {
    const formData = new FormData();
    formData.append('file', request.file);

    const response = await apiClient.post<ApiResponse<Invoice>>('/invoices/import', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data.data;
  },

  // Download invoice as PDF
  downloadInvoice: async (invoiceNumber: string): Promise<Blob> => {
    const response = await apiClient.get(`/invoices/${invoiceNumber}/download`, {
      responseType: 'blob',
    });
    return response.data;
  },
};