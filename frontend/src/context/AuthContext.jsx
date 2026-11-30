
import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [authLoading, setAuthLoading] = useState(true);

    // Check whether the user is already logged in
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const response = await api("/auth/profile");
                setUser(response.user);
            } catch (error) {
                setUser(null);
            } finally {
                setAuthLoading(false);
            }
        };

        checkAuth();
    }, []);

    // Register user
    const register = async (userData) => {
        const response = await api("/auth/register", {
            method: "POST",
            body: JSON.stringify(userData),
        });

        setUser(response.user);
        return response;
    };

    // Login user
    const login = async (credentials) => {
        const response = await api("/auth/login", {
            method: "POST",
            body: JSON.stringify(credentials),
        });

        setUser(response.user);
        return response;
    };

    // Logout user
    const logout = async () => {
        try {
            await api("/auth/logout", {
                method: "POST",
            });
        } finally {
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                authLoading,
                register,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

// Custom hook
export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
};
