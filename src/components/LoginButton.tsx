
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import ProfileMenu from './ProfileMenu';

interface LoginButtonProps {
  isLandingPage?: boolean;
}

const LoginButton: React.FC<LoginButtonProps> = ({ isLandingPage = false }) => {
  const { isLoggedIn, login } = useAuth();
  const navigate = useNavigate();
  
  const handleLogin = () => {
    login();
    if (isLandingPage) {
      navigate('/app');
    }
  };
  
  return (
    <div className="flex items-center gap-2">
      {isLoggedIn ? (
        <ProfileMenu />
      ) : (
        <button 
          onClick={handleLogin}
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
