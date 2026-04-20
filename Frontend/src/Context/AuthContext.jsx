import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user'));
        if (storedUser) {
            setUser(storedUser);
        }
    }, []);

    const login = (data) => {
        localStorage.setItem('user', JSON.stringify(data));
        setUser(data);
    };

    const logout = () => {
        localStorage.removeItem('user');
        setUser(null);
    };

    const updateUser = (data) => {
        setUser(data);
        localStorage.setItem('user', JSON.stringify(data));
    };

    return (
        <AuthContext.Provider value={{ user, setUser, login, logout, updateUser }}>
            {children}
        </AuthContext.Provider>
    );
};