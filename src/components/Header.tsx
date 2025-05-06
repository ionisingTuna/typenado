
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full p-8 grid grid-cols-1 md:grid-cols-3">
      <div className="flex items-center">
        <div className="w-8 h-8 bg-black mr-2"></div>
        <span className="font-bold text-xl">Geo-Type</span>
      </div>
      
      <div className="hidden md:flex justify-center items-center">
        <div className="grid-pattern h-8 w-8"></div>
      </div>
      
      <div className="hidden md:flex justify-end items-center">
        <div className="text-xs uppercase tracking-widest">Minimalist typing test</div>
      </div>
    </header>
  );
};

export default Header;
