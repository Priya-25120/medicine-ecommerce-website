// Mock authentication hook for frontend-only application
export function useAuth() {
  return {
    isAuthenticated: true,
    isLoading: false,
    error: null,
    signinRedirect: async () => {},
    removeUser: async () => {},
  };
}
