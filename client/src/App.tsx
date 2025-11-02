import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import Profile from './pages/Profile';
import Home from './pages/Home';
import './App.css';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <div className=\"flex justify-center items-center h-screen\">Loading...</div>;
  }
  
  return user ? <>{children}</> : <Navigate to=\"/login\" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className=\"min-h-screen bg-gray-50\">
          <Navbar />
          <main className=\"container mx-auto px-4 py-8\">
            <Routes>
              <Route path=\"/\" element={<Home />} />
              <Route path=\"/login\" element={<Login />} />
              <Route path=\"/register\" element={<Register />} />
              <Route path=\"/dashboard\" element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } />
              <Route path=\"/tasks\" element={
                <ProtectedRoute>
                  <Tasks />
                </ProtectedRoute>
              } />
              <Route path=\"/profile\" element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;