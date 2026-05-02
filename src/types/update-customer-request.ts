import type { CustomerAddress } from "./customer-address";

export interface UpdateCustomerRequest {
  email: string;
  phone?: string;
  address?: CustomerAddress | null;
}
