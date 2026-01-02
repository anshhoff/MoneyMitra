import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProfileDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    setLogoutLoading(true);
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
      setLogoutLoading(false);
    }
  };

  // Get user initials for avatar
  const getInitials = () => {
    if (user?.displayName) {
      return user.displayName
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
    }
    return user?.email?.[0]?.toUpperCase() || 'U';
  };

  return (
    <div className="relative">
      {/* Profile Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 transition-all shadow-md hover:shadow-lg active:scale-95"
        title="Open profile menu"
      >
        {/* Avatar Circle */}
        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center shadow-sm">
          <span className="text-white text-sm font-bold">{getInitials()}</span>
        </div>
        
        {/* Dropdown Arrow */}
        <svg
          className={`w-4 h-4 text-black transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-200 z-50 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-teal-400 to-cyan-500 px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-white text-lg font-bold">{getInitials()}</span>
              </div>
              <div>
                <p className="text-white font-semibold text-sm">
                  {user?.displayName || 'User'}
                </p>
                <p className="text-white/80 text-xs">{user?.email}</p>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="px-6 py-4 border-b border-gray-100">
            <div className="space-y-3">
              {/* Email */}
              <div>
                <label className="text-xs font-medium text-gray-500 uppercase">Email</label>
                <p className="text-sm text-gray-700 mt-1 break-all">{user?.email}</p>
              </div>

              {/* User ID */}
              <div>
                <label className="text-xs font-medium text-gray-500 uppercase">User ID</label>
                <p className="text-xs text-gray-600 mt-1 font-mono break-all">{user?.uid}</p>
              </div>

              {/* Auth Method */}
              <div>
                <label className="text-xs font-medium text-gray-500 uppercase">Signed In</label>
                <p className="text-sm text-gray-700 mt-1">
                  {user?.providerData?.[0]?.providerId === 'google.com' ? '🔵 Google' : '📧 Email'}
                </p>
              </div>

              {/* Account Created */}
              <div>
                <label className="text-xs font-medium text-gray-500 uppercase">Member Since</label>
                <p className="text-sm text-gray-700 mt-1">
                  {user?.metadata?.creationTime 
                    ? new Date(user.metadata.creationTime).toLocaleDateString()
                    : 'Recently'}
                </p>
              </div>
            </div>
          </div>

          {/* Footer - Logout Button */}
          <div className="px-6 py-3 bg-gray-50">
            <button
              onClick={handleLogout}
              disabled={logoutLoading}
              className={`w-full py-2 rounded-lg font-medium text-sm transition-all flex items-center justify-center gap-2 ${
                logoutLoading
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-red-100 text-red-700 hover:bg-red-200 active:scale-95'
              }`}
            >
              {logoutLoading ? (
                <>
                  <span className="inline-block w-4 h-4 border-2 border-red-700 border-t-transparent rounded-full animate-spin"></span>
                  Logging out...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Logout
                </>
              )}
            </button>
          </div>

          {/* Close on Click Outside - handled by parent */}
        </div>
      )}

      {/* Backdrop - close dropdown when clicking outside */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default ProfileDropdown;
