import type { Customer, UpdateCustomerRequest } from "@/types";
import apiClient from "./api";

/** Extract an array from whatever shape the server's paginated envelope has */
function extractArray<T>(data: unknown): T[] {
  if (Array.isArray(data)) return data as T[];
  if (data && typeof data === 'object') {
    const obj = data as Record<string, unknown>;
    if (Array.isArray(obj['items'])) return obj['items'] as T[];
    if (Array.isArray(obj['data'])) return obj['data'] as T[];
    if (Array.isArray(obj['results'])) return obj['results'] as T[];
  }
  return [];
}

export const customerService = {
  getCustomers: async (): Promise<Customer[]> => {
    const response = await apiClient.get('/clients');
    return extractArray<Customer>(response.data);
  },

  getCustomerById: async (id: string): Promise<Customer> => {
    const response = await apiClient.get<Customer>(`/clients/${id}`);
    return response.data;
  },

  updateCustomer: async (id: string, request: UpdateCustomerRequest): Promise<void> => {
    await apiClient.put(`/clients/${id}/contact`, request);
  },
};
