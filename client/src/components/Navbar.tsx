import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className=\"bg-white shadow-lg\">
      <div className=\"container mx-auto px-4\">
        <div className=\"flex justify-between items-center py-4\">
          <Link to=\"/\" className=\"text-xl font-bold text-blue-600\">
            FullStack Starter
          </Link>
          
          <div className=\"flex items-center space-x-4\">
            {user ? (
              <>
                <Link to=\"/dashboard\" className=\"text-gray-700 hover:text-blue-600\">
                  Dashboard
                </Link>
                <Link to=\"/tasks\" className=\"text-gray-700 hover:text-blue-600\">
                  Tasks
                </Link>
                <Link to=\"/profile\" className=\"text-gray-700 hover:text-blue-600\">
                  Profile
                </Link>
                <span className=\"text-gray-600\">Welcome, {user.username}</span>
                <button
                  onClick={handleLogout}
                  className=\"btn-secondary\"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to=\"/login\" className=\"text-gray-700 hover:text-blue-600\">
                  Login
                </Link>
                <Link to=\"/register\" className=\"btn-primary\">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;