
import React, {
  createContext,
  useContext,
  useState,
} from "react";

import "./AuthContext.css";

const AuthContext = createContext(null);

function loadStoredAuth() {
  try {
    const savedUser = localStorage.getItem("user");
    const savedToken = localStorage.getItem("token");

    if (savedUser && savedToken) {
      return {
        user: JSON.parse(savedUser),
        token: savedToken,
      };
    }

    localStorage.removeItem("user");
    localStorage.removeItem("token");
  } catch (error) {
    console.error("Unable to load authentication data:", error);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  }

  return { user: null, token: null };
}

// AUTH PROVIDER
export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(loadStoredAuth);
  const { user, token } = auth;
  const loading = false;

  // LOGIN FUNCTION
  const login = (userData, authToken) => {
    try {
      localStorage.setItem(
        "user",
        JSON.stringify(userData)
      );

      localStorage.setItem("token", authToken);

      setAuth({ user: userData, token: authToken });
    } catch (error) {
      console.error("Login storage error:", error);
      throw error;
    }
  };

  // LOGOUT FUNCTION
  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    setAuth({ user: null, token: null });
  };

  // AUTHENTICATION STATUS
  const isAuthenticated = Boolean(token);

  // CONTEXT VALUE
  const authValue = {
    user,
    token,
    loading,
    isAuthenticated,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={authValue}>
      <div className="auth-content">
        {children}
      </div>
    </AuthContext.Provider>
  );
}

// CUSTOM AUTH HOOK
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}

export default AuthContext;
