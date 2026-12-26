
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import { AuthContext } from "./AuthContext";
import type { AuthUser } from "../types/auth";
import { tokenStorage } from "../utils/tokenStorage";
import api from "../services/api";

interface AuthProviderProps {
  children: ReactNode;
}

interface CurrentUserResponse {
  success: boolean;
  user: AuthUser;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [token, setToken] = useState<string | null>(
    () => tokenStorage.getToken()
  );

  const [user, setUser] = useState<AuthUser | null>(null);

  const [isLoading, setIsLoading] = useState<boolean>(
    () => Boolean(tokenStorage.getToken())
  );

  const isAuthenticated = Boolean(user && token);

  // Restore and verify the session when the app starts.
  useEffect(() => {
    const storedToken = tokenStorage.getToken();

    if (!storedToken) return;

    const restoreSession = async () => {
      try {
        const response = await api.get<CurrentUserResponse>("/auth/me");

        setUser(response.data.user);
      } catch {
        tokenStorage.removeToken();
        setToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    void restoreSession();
  }, []);

  const login = (user: AuthUser, token: string) => {
    tokenStorage.setToken(token);
    setUser(user);
    setToken(token);
  };

  const logout = () => {
    tokenStorage.removeToken();
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
