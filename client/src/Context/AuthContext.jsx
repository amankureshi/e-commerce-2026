
import { createContext, useContext, useState } from "react";
import axios from "axios";

const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }

    return context;
};

const API_URL = "https://e-commerce-2026-backend-one.vercel.app/api/auth";

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const saveAuth = (data) => {
        if (data.token) {
            localStorage.setItem("token", data.token);
        }

        if (data.user) {
            localStorage.setItem("user", JSON.stringify(data.user));
            setUser(data.user);
        }
    };

    const register = async (name, email, password) => {
        const response = await axios.post(`${API_URL}/register`, {
            name,
            email,
            password,
        });

        saveAuth(response.data);
        return response.data;
    };

    const login = async (email, password) => {
        const response = await axios.post(`${API_URL}/login`, {
            email,
            password,
        });

        saveAuth(response.data);
        return response.data;
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{ user, setUser, register, login, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
};
