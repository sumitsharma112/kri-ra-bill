import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const AuthContext = createContext();

const INITIAL_USERS = [
    {
        id: 'admin-1',
        username: 'krira-sumit',
        password: 'Ankit-Sumit', // In a real app, this should be hashed
        role: 'admin',
        name: 'Admin User'
    },
    {
        id: 'viewer-1',
        username: 'viewer',
        password: 'password123',
        role: 'viewer',
        name: 'View Only User'
    }
];

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [users, setUsers] = useState(() => {
        const savedUsers = localStorage.getItem('billing_app_users_v1');
        return savedUsers ? JSON.parse(savedUsers) : INITIAL_USERS;
    });

    useEffect(() => {
        // Check for active session
        const session = localStorage.getItem('billing_app_session');
        if (session) {
            setUser(JSON.parse(session));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('billing_app_users_v1', JSON.stringify(users));
    }, [users]);

    const login = (username, password) => {
        const foundUser = users.find(u => u.username === username && u.password === password);
        if (foundUser) {
            const { password, ...userWithoutPassword } = foundUser;
            setUser(userWithoutPassword);
            localStorage.setItem('billing_app_session', JSON.stringify(userWithoutPassword));
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('billing_app_session');
    };

    const addUser = (newUser) => {
        setUsers(prev => [...prev, { ...newUser, id: uuidv4() }]);
    };

    const deleteUser = (id) => {
        setUsers(prev => prev.filter(u => u.id !== id));
    };

    return (
        <AuthContext.Provider value={{ user, users, login, logout, addUser, deleteUser }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
