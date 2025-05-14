
import React from 'react';

const TestShortcuts: React.FC = () => {
  return (
    <div className="flex flex-wrap gap-4 mt-4 text-sm">
      <div>Press <span className="px-1 bg-black text-white">ESC</span> to reset</div>
      <div>Press <span className="px-1 bg-black text-white">TAB</span> to restart test</div>
    </div>
  );
};

export default TestShortcuts;
