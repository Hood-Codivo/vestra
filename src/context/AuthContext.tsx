import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { AuthUser } from "../lib/api/auth";
import { getProfile } from "../lib/api/auth";
import { clearStoredToken, getStoredToken, setStoredToken } from "../lib/authToken";
import { ApiError } from "../lib/http";

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string, user: AuthUser) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => getStoredToken());
  const [user, setUser] = useState<AuthUser | null>(null);
  const queryClient = useQueryClient();

  const profileQuery = useQuery({
    queryKey: ["auth", "profile"],
    queryFn: getProfile,
    enabled: Boolean(token),
    retry: false,
  });

  useEffect(() => {
    if (profileQuery.data?.data.user) {
      setUser(profileQuery.data.data.user);
    }
  }, [profileQuery.data]);

  useEffect(() => {
    const error = profileQuery.error;
    if (error instanceof ApiError && error.status === 401) {
      logout();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profileQuery.error]);

  function login(nextToken: string, nextUser: AuthUser) {
    setStoredToken(nextToken);
    setToken(nextToken);
    setUser(nextUser);
  }

  function logout() {
    clearStoredToken();
    setToken(null);
    setUser(null);
    queryClient.removeQueries({ queryKey: ["auth", "profile"] });
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(token),
        isLoading: Boolean(token) && profileQuery.isPending,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
