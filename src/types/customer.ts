import type { CustomerAddress } from "./customer-address";

export interface Customer {
  id: string;
  rfc: string;
  name: string;
  email: string;
  phone: string;
  address: CustomerAddress;
  createdAt: string;
  updatedAt: string;
}
