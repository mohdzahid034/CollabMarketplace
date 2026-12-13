const ACCESS_TOKEN_KEY = 'access_token';

export const tokenStorage = {
  getToken(): string | null {
    return sessionStorage.getItem(ACCESS_TOKEN_KEY);
  },

  setToken(token: string): void {
    sessionStorage.setItem(ACCESS_TOKEN_KEY, token);
  },

  removeToken(): void {
    sessionStorage.removeItem(ACCESS_TOKEN_KEY);
  },

  hasToken(): boolean {
  return Boolean(this.getToken());
},
};
