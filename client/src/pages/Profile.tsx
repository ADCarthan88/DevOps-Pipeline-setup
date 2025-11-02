import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { authService } from '../services/authService';

const Profile: React.FC = () => {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || '',
    avatar: user?.avatar || ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await authService.updateProfile(formData);
      setMessage('Profile updated successfully!');
      setEditing(false);
    } catch (error: any) {
      setMessage(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className=\"max-w-2xl mx-auto\">
      <h1 className=\"text-3xl font-bold text-gray-900 mb-6\">Profile</h1>
      
      <div className=\"card\">
        {message && (
          <div className={`mb-4 p-3 rounded ${
            message.includes('successfully') 
              ? 'bg-green-100 text-green-700 border border-green-400'
              : 'bg-red-100 text-red-700 border border-red-400'
          }`}>
            {message}
          </div>
        )}

        {editing ? (
          <form onSubmit={handleSubmit} className=\"space-y-4\">
            <div>
              <label className=\"block text-sm font-medium text-gray-700 mb-1\">
                Username
              </label>
              <input
                type=\"text\"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                className=\"input-field\"
                required
                minLength={3}
              />
            </div>

            <div>
              <label className=\"block text-sm font-medium text-gray-700 mb-1\">
                Email
              </label>
              <input
                type=\"email\"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className=\"input-field\"
                required
              />
            </div>

            <div>
              <label className=\"block text-sm font-medium text-gray-700 mb-1\">
                Avatar URL
              </label>
              <input
                type=\"url\"
                value={formData.avatar}
                onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
                className=\"input-field\"
                placeholder=\"https://example.com/avatar.jpg\"
              />
            </div>

            <div className=\"flex space-x-2\">
              <button
                type=\"submit\"
                disabled={loading}
                className=\"btn-primary disabled:opacity-50\"
              >
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
              <button
                type=\"button\"
                onClick={() => {
                  setEditing(false);
                  setFormData({
                    username: user.username,
                    email: user.email,
                    avatar: user.avatar || ''
                  });
                }}
                className=\"btn-secondary\"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className=\"space-y-4\">
            <div className=\"flex items-center space-x-4 mb-6\">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt=\"Avatar\"
                  className=\"w-16 h-16 rounded-full object-cover\"
                />
              ) : (
                <div className=\"w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center\">
                  <span className=\"text-gray-600 text-xl font-semibold\">
                    {user.username.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
              <div>
                <h2 className=\"text-xl font-semibold\">{user.username}</h2>
                <p className=\"text-gray-600\">{user.email}</p>
              </div>
            </div>

            <div className=\"grid md:grid-cols-2 gap-4\">
              <div>
                <label className=\"block text-sm font-medium text-gray-700 mb-1\">
                  Username
                </label>
                <p className=\"text-gray-900\">{user.username}</p>
              </div>
              <div>
                <label className=\"block text-sm font-medium text-gray-700 mb-1\">
                  Email
                </label>
                <p className=\"text-gray-900\">{user.email}</p>
              </div>
              <div>
                <label className=\"block text-sm font-medium text-gray-700 mb-1\">
                  Role
                </label>
                <p className=\"text-gray-900 capitalize\">{user.role}</p>
              </div>
              <div>
                <label className=\"block text-sm font-medium text-gray-700 mb-1\">
                  Member Since
                </label>
                <p className=\"text-gray-900\">
                  {new Date(user.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            <button
              onClick={() => setEditing(true)}
              className=\"btn-primary\"
            >
              Edit Profile
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;