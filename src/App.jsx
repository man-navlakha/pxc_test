import React from 'react';
import { Routes, Route } from "react-router-dom";

import Login from './Login';
import MainPage from './MainPage';
import ProtectedRoute from './ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route 
        path="/" 
        element={
          <ProtectedRoute>
            <MainPage />
          </ProtectedRoute>
        } 
      />
    </Routes>
  );
}

export default App;