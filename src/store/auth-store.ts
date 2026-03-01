import type { StateCreator } from "zustand";
import type { AuthActions, AuthState } from "./types";
import { authService } from "@/services";

export const createAuthSlice: StateCreator<
  AuthState & AuthActions,
  [],
  [],
  AuthState & AuthActions
> = (set) => ({
  // Initial state
  user: null,
  isAuthenticated: false,

  // Actions
  setUser: (user) => set({ 
    user, 
    isAuthenticated: !!user 
  }),

  logout: () => {
    authService.removeToken();
    set({ 
      user: null, 
      isAuthenticated: false 
    });
  },
});