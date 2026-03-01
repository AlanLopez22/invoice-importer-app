import type { StateCreator } from "zustand";
import type { UIActions, UIState, Notification, Theme } from "./types";

const getInitialTheme = (): Theme => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('theme') as Theme | null;
    if (stored === 'light' || stored === 'dark') return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
};

const applyTheme = (theme: Theme) => {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  localStorage.setItem('theme', theme);
};

export const createUISlice: StateCreator<
  UIState & UIActions,
  [],
  [],
  UIState & UIActions
> = (set, get) => ({
  // Initial state
  globalLoading: false,
  sidebarOpen: true,
  currentView: 'dashboard',
  notifications: [],
  theme: (() => {
    const t = getInitialTheme();
    applyTheme(t);
    return t;
  })(),

  // Actions
  setGlobalLoading: (loading) => {
    set({ globalLoading: loading });
  },

  toggleSidebar: () => {
    set((state) => ({ sidebarOpen: !state.sidebarOpen }));
  },

  setCurrentView: (view) => {
    set({ currentView: view });
  },

  addNotification: (notification) => {
    const id = Math.random().toString(36).substring(2, 9);
    const newNotification: Notification = {
      id,
      duration: 5000,
      ...notification
    };

    set((state) => ({
      notifications: [...state.notifications, newNotification]
    }));

    // Auto-remove notification after duration
    if (newNotification.duration) {
      setTimeout(() => {
        get().removeNotification(id);
      }, newNotification.duration);
    }
  },

  removeNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter(n => n.id !== id)
    }));
  },

  toggleTheme: () => {
    const newTheme: Theme = get().theme === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);
    set({ theme: newTheme });
  },

  setTheme: (theme) => {
    applyTheme(theme);
    set({ theme });
  },
});