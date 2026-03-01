export const authService = {
  // Store token after Auth0 authentication
  setToken: (token: string) => {
    localStorage.setItem('auth_token', token);
  },

  // Remove token on logout
  removeToken: () => {
    localStorage.removeItem('auth_token');
  },

  // Get the stored token
  getToken: (): string | null => {
    return localStorage.getItem('auth_token');
  },

  // Check if user is authenticated
  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('auth_token');
  },
};