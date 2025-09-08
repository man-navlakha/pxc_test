import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../utils/api';

const AuthContext = createContext(null);

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkUserLoggedIn = async () => {
            try {
                const response = await api.get('/me/');
                setUser(response.data);
            } catch (error) {
                console.log("No user is logged in.");
                setUser(null);
            } finally {
                setLoading(false);
            }
        };
        checkUserLoggedIn();
    }, []);

    const logout = async () => {
        try {
            await api.post('/user/logout/');
        } catch (error) {
            console.error("Backend logout failed.", error);
        } finally {
            setUser(null);
            window.location.href = '/login'; // Redirect to login after logout
        }
    };

    const value = { user, loading, logout };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};