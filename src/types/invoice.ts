export interface Invoice {
  id: string;
  folioFiscal: string;
  issuedAt: string;
  stampedAt: string;
  subTotal: number;
  total: number;
  currency: string;
  voucherType: string;
  clientId: string;
  clientName: string;
  clientEmail: string | null;
  hasPdf: boolean;
}

export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
}

