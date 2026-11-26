import { createContext, useContext, useEffect, useState } from "react";
import AxiosInstance from "../services/AxiosInstance";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setLoading(false);
      return;
    }

    AxiosInstance.post("/user/authLogin")
      .then((response) => setUser(response.data.user))
      .catch(() => {
        localStorage.removeItem("token");
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const register = async (formData) => {
    const response = await AxiosInstance.post("/user/add", formData);
    return response.data;
  };

  const login = async (credentials) => {
    const response = await AxiosInstance.post("/user/login", credentials);
    localStorage.setItem("token", response.data.token);
    setUser(response.data.user);
    return response.data;
  };

  const logout = async () => {
    try {
      await AxiosInstance.get("/user/logoutUser");
    } finally {
      localStorage.removeItem("token");
      setUser(null);
    }
  };

  const logoutAll = async () => {
    try {
      await AxiosInstance.get("/user/AllLogout");
    } finally {
      localStorage.removeItem("token");
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, setUser, loading, register, login, logout, logoutAll }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
