import type { StateCreator } from "zustand";
import type { CustomerActions, CustomerState } from "./types";
import { customerService } from "@/services";
import type { Customer } from "@/types";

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
    let customers: Customer[] = [];
    try {
      customers = await customerService.getCustomers();
    }
    finally {
      set({ customers, loading: false });
    }
  },

  updateCustomer: async (id, customerData) => {
    set({ loading: true, error: null });
    try {
      const updatedCustomer = await customerService.updateCustomer(
        id,
        customerData
      );

      if (!updatedCustomer) {
        set({
          error: "Failed to update customer",
          loading: false,
        });
      }
    } catch (error) {
      set({
        error: "Failed to update customer",
        loading: false,
      });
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
