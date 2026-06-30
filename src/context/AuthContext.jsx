import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { clearSession, getSessionUser, loginUser, signupUser } from "../lib/auth.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setCurrentUser(getSessionUser());
    setIsLoading(false);
  }, []);

  async function signup(formValues) {
    const user = await signupUser(formValues);
    setCurrentUser(user);
    return user;
  }

  async function login(formValues) {
    const user = await loginUser(formValues);
    setCurrentUser(user);
    return user;
  }

  function logout() {
    clearSession();
    setCurrentUser(null);
  }

  const value = useMemo(
    () => ({
      currentUser,
      isLoading,
      login,
      logout,
      signup
    }),
    [currentUser, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return value;
}

