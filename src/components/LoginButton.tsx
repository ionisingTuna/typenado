
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

interface LoginButtonProps {
  isLandingPage?: boolean;
}

const LoginButton: React.FC<LoginButtonProps> = ({ isLandingPage = false }) => {
  const { isLoggedIn, login, logout } = useAuth();
  const navigate = useNavigate();
  
  const handleAuth = () => {
    if (isLoggedIn) {
      logout();
      navigate('/');
    } else {
      login();
      if (isLandingPage) {
        navigate('/app');
      }
    }
  };
  
  return (
    <div className="flex items-center gap-2">
      {isLoggedIn ? (
        <button 
          onClick={handleAuth}
          className="flex items-center gap-2 px-3 py-1 border-2 border-black hover:bg-black hover:text-white transition-colors"
        >
          <div className="w-6 h-6 rounded-full bg-gray-300"></div>
          <span className="text-sm font-medium">Profile</span>
        </button>
      ) : (
        <button 
          onClick={handleAuth}
          className={`flex items-center gap-2 px-3 py-1 border-2 border-black hover:bg-black hover:text-white transition-colors ${isLandingPage ? 'bg-black text-white hover:bg-gray-800' : ''}`}
        >
          <span className="text-sm font-medium">Login</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export default LoginButton;
