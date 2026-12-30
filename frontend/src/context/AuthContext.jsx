
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import "./AuthContext.css";

const AuthContext = createContext(null);

// AUTH PROVIDER
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // LOAD SAVED AUTHENTICATION DATA
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("user");
      const savedToken = localStorage.getItem("token");

      if (savedUser && savedToken) {
        setUser(JSON.parse(savedUser));
        setToken(savedToken);
      } else {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
      }
    } catch (error) {
      console.error(
        "Unable to load authentication data:",
        error
      );

      localStorage.removeItem("user");
      localStorage.removeItem("token");

      setUser(null);
      setToken(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // LOGIN FUNCTION
  const login = (userData, authToken) => {
    try {
      localStorage.setItem(
        "user",
        JSON.stringify(userData)
      );

      localStorage.setItem("token", authToken);

      setUser(userData);
      setToken(authToken);
    } catch (error) {
      console.error("Login storage error:", error);
      throw error;
    }
  };

  // LOGOUT FUNCTION
  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    setUser(null);
    setToken(null);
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

      {loading ? (
        <div className="auth-loading">
          <div className="auth-loading-card">

            <div className="auth-loader"></div>

            <h3>Bexford Business Hub</h3>

            <p>
              Checking your authentication...
            </p>

          </div>
        </div>
      ) : (
        <div className="auth-content">
          {children}
        </div>
      )}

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
