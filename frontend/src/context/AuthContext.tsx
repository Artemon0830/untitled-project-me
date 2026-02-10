import React, {createContext, useContext, useEffect, useState} from "react";

type User={
    email:string;
}
export type AuthContextType = {
    user:User |null
    login: (user:User) => void;
    logout: () => void;
    isAuth: boolean;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {

    const [user, setUser] = useState<User |null>(null);
    // 🔄 авто-логін після refresh
    useEffect(() => {
        const savedUser = localStorage.getItem("user");
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);

    const login = (user:User) => {
        setUser(user);
        localStorage.getItem("user")
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user")
        localStorage.removeItem("accessToken")
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("cart")

    };

    return (
        <AuthContext.Provider value={{ user,login, logout, isAuth: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error("useAuth must be used inside AuthProvider");
    }
    return ctx;
};
