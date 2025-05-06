
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full p-8 grid grid-cols-1 md:grid-cols-3 gap-4 mt-16 border-t-2 border-black">
      <div className="text-xs">
        Keyboard shortcuts:
        <div className="mt-1">
          <span className="px-1 bg-black text-white mr-2">ESC</span>Reset test
        </div>
        <div className="mt-1">
          <span className="px-1 bg-black text-white mr-2">TAB</span>Restart after completion
        </div>
      </div>
      
      <div className="text-xs flex justify-center items-center">
        <div className="grid-pattern h-8 w-8"></div>
      </div>
      
      <div className="text-xs flex justify-end">
        <div className="text-right">
          <div>Geo-Type</div>
          <div>A minimalist typing test</div>
          <div>Inspired by Monkeytype</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
