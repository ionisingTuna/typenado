
import React from 'react';
import { TestConfig, TestMode } from '../types';

interface ModeSelectorProps {
  config: TestConfig;
  onConfigChange: (newConfig: TestConfig) => void;
}

const ModeSelector: React.FC<ModeSelectorProps> = ({ config, onConfigChange }) => {
  const handleModeChange = (newMode: TestMode) => {
    onConfigChange({ ...config, mode: newMode });
  };

  const handleCustomTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value > 0) {
      onConfigChange({ ...config, customTime: value });
    }
  };

  const handleCustomWordsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value > 0) {
      onConfigChange({ ...config, customWords: value });
    }
  };

  return (
    <div className="mb-8 w-full max-w-4xl">
      <div className="grid grid-cols-3 md:grid-cols-7 gap-4 mb-4">
        <button 
          className={`mode-button ${config.mode === 'time15' ? 'mode-button-active' : ''}`}
          onClick={() => handleModeChange('time15')}
        >
          15s
        </button>
        
        <button 
          className={`mode-button ${config.mode === 'time30' ? 'mode-button-active' : ''}`}
          onClick={() => handleModeChange('time30')}
        >
          30s
        </button>
        
        <button 
          className={`mode-button ${config.mode === 'time60' ? 'mode-button-active' : ''}`}
          onClick={() => handleModeChange('time60')}
        >
          60s
        </button>
        
        <button 
          className={`mode-button ${config.mode === 'words25' ? 'mode-button-active' : ''}`}
          onClick={() => handleModeChange('words25')}
        >
          25w
        </button>
        
        <button 
          className={`mode-button ${config.mode === 'words50' ? 'mode-button-active' : ''}`}
          onClick={() => handleModeChange('words50')}
        >
          50w
        </button>
        
        <button 
          className={`mode-button ${config.mode === 'words100' ? 'mode-button-active' : ''}`}
          onClick={() => handleModeChange('words100')}
        >
          100w
        </button>
        
        <button 
          className={`mode-button ${config.mode === 'custom' ? 'mode-button-active' : ''}`}
          onClick={() => handleModeChange('custom')}
        >
          Custom
        </button>
      </div>
      
      {config.mode === 'custom' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center">
            <span className="mr-4">Time:</span>
            <input 
              type="number" 
              min="5"
              value={config.customTime || ''}
              onChange={handleCustomTimeChange}
              className="p-2 bg-white border-2 border-black w-24"
              placeholder="seconds"
            />
            <span className="ml-2">sec</span>
          </div>
          
          <div className="flex items-center">
            <span className="mr-4">Words:</span>
            <input 
              type="number"
              min="1"
              value={config.customWords || ''}
              onChange={handleCustomWordsChange}
              className="p-2 bg-white border-2 border-black w-24"
              placeholder="count"
            />
            <span className="ml-2">words</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModeSelector;
