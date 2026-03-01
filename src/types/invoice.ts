import type { Customer } from "./customer";
import type { InvoiceItem } from "./invoice-item";

export interface Invoice {
  id: string;
  customerId: string;
  invoiceNumber: string;
  issueDate: string;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: 'paid' | 'pending' | 'overdue';
  customer?: Customer;
}