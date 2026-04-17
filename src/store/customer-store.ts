import type { StateCreator } from "zustand";
import type { CustomerActions, CustomerState } from "./types";
import { customerService } from "@/services";

export const createCustomerSlice: StateCreator<
  CustomerState & CustomerActions,
  [],
  [],
  CustomerState & CustomerActions
> = (set) => ({
  // Initial state
  customers: [],
  selectedCustomer: null,
  loading: false,
  error: null,

  // Actions
  loadCustomers: async () => {
    set({ loading: true, error: null });
    try {
      const customers = await customerService.getCustomers();
      set({ customers, loading: false });
    } catch {
      set({ customers: [], loading: false });
    }
  },

  updateCustomer: async (id, request) => {
    set({ loading: true, error: null });
    try {
      await customerService.updateCustomer(id, request);
      set({ loading: false });
    } catch (error) {
      set({ error: 'Failed to update customer', loading: false });
      throw error;
    }
  },

  selectCustomer: (customer) => {
    set({ selectedCustomer: customer });
  },

  clearError: () => {
    set({ error: null });
  },
});
