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
  xmlStorageKey: string | null;
  pdfStorageKey: string | null;
}
