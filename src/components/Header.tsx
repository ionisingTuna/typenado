
import React from 'react';
import LoginButton from './LoginButton';
import { useNavigate } from 'react-router-dom';

const Header: React.FC = () => {
  const navigate = useNavigate();

  const handleLogoClick = () => {
    // Navigate to home and then reload to ensure a fresh test
    navigate('/');
    window.location.reload();
  };

  return (
    <header className="w-full p-8 grid grid-cols-1 md:grid-cols-3">
      <div className="flex items-center cursor-pointer" onClick={handleLogoClick}>
        <div className="w-8 h-8 bg-black mr-2"></div>
        <span className="font-bold text-xl">TypeNado</span>
      </div>
      
      <div className="hidden md:flex justify-center items-center">
        <div className="grid-pattern h-8 w-8"></div>
      </div>
      
      <div className="flex justify-end items-center">
        <LoginButton />
      </div>
    </header>
  );
};

export default Header;
