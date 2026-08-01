import { jwtDecode } from "jwt-decode";
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)

    useEffect(() => {
      const token = localStorage.getItem('token')

      if(!token) return

      try {
        const decoded = jwtDecode(token)
        setUser(decoded)
      } catch (error) {
        localStorage.removeItem('token')
      }
    }, [])
    
    const login = (token) => {
        try {
            localStorage.setItem("token", token);

            const decoded = jwtDecode(token);

            setUser(decoded);
        } catch (error) {
            console.error("Invalid token:", error);
            localStorage.removeItem("token");
            setUser(null);
        }
    }

    const logout = () => {
        localStorage.removeItem('token')
        setUser(null)
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                logout
            }}
            >
                {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)