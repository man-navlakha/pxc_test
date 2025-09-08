import React from 'react';
import { useAuth } from './context/AuthContext';

const MainPage = () => {
    const { user, logout } = useAuth();

    if (!user) {
        // This case should ideally not be reached if ProtectedRoute works correctly
        return <div>Error: Not authenticated.</div>;
    }

    return (
        <div style={{ padding: '2rem' }}>
            <h1>Welcome to the Main Page</h1>
            <h2 style={{ color: '#888' }}>You are logged in as: {user.username}</h2>
            
            <h3>Full Profile Data from API:</h3>
            <pre style={{ background: '#eee', padding: '1rem', borderRadius: '5px', textAlign: 'left', color: '#333' }}>
                {JSON.stringify(user, null, 2)}
            </pre>
            
            <button onClick={logout} style={{ marginTop: '2rem' }}>
                Logout
            </button>
        </div>
    );
};

export default MainPage;