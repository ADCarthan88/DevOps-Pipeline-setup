import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className=\"text-center\">
      <div className=\"max-w-4xl mx-auto\">
        <h1 className=\"text-5xl font-bold text-gray-900 mb-6\">
          Welcome to FullStack Starter Kit
        </h1>
        <p className=\"text-xl text-gray-600 mb-8\">
          A modern, secure, and scalable full-stack web application starter template
          built with React, Node.js, and MongoDB.
        </p>
        
        <div className=\"grid md:grid-cols-3 gap-8 mb-12\">
          <div className=\"card\">
            <h3 className=\"text-xl font-semibold mb-4\">🔐 Secure Authentication</h3>
            <p className=\"text-gray-600\">
              JWT-based authentication with secure password hashing and token management.
            </p>
          </div>
          <div className=\"card\">
            <h3 className=\"text-xl font-semibold mb-4\">⚡ Modern Tech Stack</h3>
            <p className=\"text-gray-600\">
              Built with React, TypeScript, Node.js, Express, and MongoDB for optimal performance.
            </p>
          </div>
          <div className=\"card\">
            <h3 className=\"text-xl font-semibold mb-4\">📱 Responsive Design</h3>
            <p className=\"text-gray-600\">
              Mobile-first design with Tailwind CSS for beautiful, responsive interfaces.
            </p>
          </div>
        </div>

        {user ? (
          <div className=\"space-x-4\">
            <Link to=\"/dashboard\" className=\"btn-primary\">
              Go to Dashboard
            </Link>
            <Link to=\"/tasks\" className=\"btn-secondary\">
              Manage Tasks
            </Link>
          </div>
        ) : (
          <div className=\"space-x-4\">
            <Link to=\"/register\" className=\"btn-primary\">
              Get Started
            </Link>
            <Link to=\"/login\" className=\"btn-secondary\">
              Sign In
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;