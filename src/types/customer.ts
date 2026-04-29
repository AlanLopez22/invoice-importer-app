import type { CustomerAddress } from "./customer-address";

export interface Customer {
  id: string;
  taxId: string;
  name: string;
  taxRegime: string;
  postalCode: string;
  email?: string;
  phone?: string;
  address?: CustomerAddress;
  invoiceCount: number;
}
