
import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const LoginButton: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  const handleLogin = () => {
    // In the real implementation, this would open a login modal or redirect
    // For the mockup, we'll just toggle the login state
    setIsLoggedIn(!isLoggedIn);
  };
  
  return (
    <div className="flex items-center gap-2">
      {isLoggedIn ? (
        <button 
          onClick={handleLogin}
          className="flex items-center gap-2 px-3 py-1 border-2 border-black hover:bg-black hover:text-white transition-colors"
        >
          <div className="w-6 h-6 rounded-full bg-gray-300"></div>
          <span className="text-sm font-medium">Profile</span>
        </button>
      ) : (
        <button 
          onClick={handleLogin}
          className="flex items-center gap-2 px-3 py-1 border-2 border-black hover:bg-black hover:text-white transition-colors"
        >
          <span className="text-sm font-medium">Login</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export default LoginButton;
