import type { Customer, UpdateCustomerRequest } from "@/types";
import apiClient from "./api";

export const customerService = {
  // Get all customers
  getCustomers: async (): Promise<Customer[]> => {
    const response = await apiClient.get<Customer[]>('/customers');
    return response.data;
  },

  // Update customer
  updateCustomer: async (id: string, customer: UpdateCustomerRequest): Promise<boolean> => {
    const response = await apiClient.put<UpdateCustomerRequest>(`/customers/${id}`, customer);
    return response.status === 204 ? true : false;
  },
};