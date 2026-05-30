import { createContext, useState } from "react";
import { apiInstance } from "../api";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [token, setToken] = useState(null);

  const login = async (email, password) => {
    const res = await apiInstance.post("/auth/login", {
      email,
      password,
    });

    setToken(res.data.access_token);
  };

  return (
    <AuthContext.Provider value={{ login, token }}>
      {children}
    </AuthContext.Provider>
  );
}