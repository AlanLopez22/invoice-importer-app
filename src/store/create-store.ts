import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { AppStore } from './types';
import { createAuthSlice } from './auth-store';
import { createCustomerSlice } from './customer-store';
import { createInvoiceSlice } from './invoice-store';
import { createUISlice } from './ui-store';

export const createAppStore = () => 
  create<AppStore>()(
    devtools(
      (...a) => ({
        ...createAuthSlice(...a),
        ...createCustomerSlice(...a),
        ...createInvoiceSlice(...a),
        ...createUISlice(...a),
      }),
      {
        name: 'app-store',
        trace: !import.meta.env.PROD,
      }
    )
  );