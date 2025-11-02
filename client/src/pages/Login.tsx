import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=\"max-w-md mx-auto\">
      <div className=\"card\">
        <h2 className=\"text-2xl font-bold text-center mb-6\">Sign In</h2>
        
        {error && (
          <div className=\"bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4\">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className=\"space-y-4\">
          <div>
            <label className=\"block text-sm font-medium text-gray-700 mb-1\">
              Email
            </label>
            <input
              type=\"email\"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className=\"input-field\"
              required
            />
          </div>

          <div>
            <label className=\"block text-sm font-medium text-gray-700 mb-1\">
              Password
            </label>
            <input
              type=\"password\"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className=\"input-field\"
              required
            />
          </div>

          <button
            type=\"submit\"
            disabled={loading}
            className=\"w-full btn-primary disabled:opacity-50\"
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <p className=\"text-center mt-4 text-gray-600\">
          Don't have an account?{' '}
          <Link to=\"/register\" className=\"text-blue-600 hover:underline\">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;