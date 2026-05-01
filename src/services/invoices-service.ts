import type { Invoice, PagedResult, SendInvoiceRequest } from "@/types";
import apiClient from "./api";

export interface InvoiceFilters {
  clientId?: string;
  folioFiscal?: string;
  cfdiVersion?: string;
  voucherType?: string;
  from?: string;
  to?: string;
}

export interface InvoiceListParams extends InvoiceFilters {
  page?: number;
  pageSize?: number;
  orderBy?: string;
}

export const invoicesService = {
  getInvoices: async (params?: InvoiceListParams): Promise<PagedResult<Invoice>> => {
    const qp: Record<string, string> = {};
    if (params?.clientId) qp['clientId'] = params.clientId;
    if (params?.folioFiscal) qp['folioFiscal'] = params.folioFiscal;
    if (params?.cfdiVersion) qp['cfdiVersion'] = params.cfdiVersion;
    if (params?.voucherType) qp['voucherType'] = params.voucherType;
    if (params?.from) qp['from'] = params.from;
    if (params?.to) qp['to'] = params.to;
    if (params?.page) qp['page'] = String(params.page);
    if (params?.pageSize) qp['pageSize'] = String(params.pageSize);
    if (params?.orderBy) qp['orderBy'] = params.orderBy;
    const response = await apiClient.get<PagedResult<Invoice>>('/invoices', { params: qp });
    return response.data;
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
