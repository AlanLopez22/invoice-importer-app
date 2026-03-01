import type { CustomerAddress } from "./customer-address";

export interface UpdateCustomerRequest {
  rfc: string;
  name: string;
  email: string;
  phone: string;
  address: CustomerAddress;
}