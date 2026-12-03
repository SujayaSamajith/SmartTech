import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  fetchCurrentUser,
  submitLogin,
  submitLogout,
  submitRegistration,
} from "../services/auth";
import type { AuthUser, LoginCredentials, RegistrationDetails } from "../services/auth";
import { AuthContext } from "./AuthContext";

function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchCurrentUser()
      .then((currentUser) => { if (active) setUser(currentUser); })
      .catch(() => { if (active) setUser(null); })
      .finally(() => { if (active) setIsLoading(false); });
    return () => { active = false; };
  }, []);

  const login = useCallback(async (credentials: LoginCredentials) => {
    const signedInUser = await submitLogin(credentials);
    setUser(signedInUser);
    return signedInUser;
  }, []);

  const register = useCallback(async (details: RegistrationDetails) => {
    const newUser = await submitRegistration(details);
    return newUser;
  }, []);

  const logout = useCallback(async () => {
    try {
      await submitLogout();
    } finally {
      setUser(null);
    }
  }, []);

  const value = useMemo(() => ({ user, isLoading, login, register, logout }), [user, isLoading, login, register, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
