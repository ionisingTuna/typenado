
import React from 'react';

interface CrtModeProps {
  active: boolean;
}

const CrtMode: React.FC<CrtModeProps> = ({ active }) => {
  if (!active) return null;
  
  return (
    <style jsx global>{`
      body {
        background-color: #000;
        color: #0f0;
        font-family: 'IBM Plex Mono', monospace;
        text-shadow: 0 0 5px #0f0;
        position: relative;
      }
      
      body::before {
        content: "";
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0.15) 50%);
        background-size: 100% 4px;
        pointer-events: none;
        z-index: 100;
      }
      
      body::after {
        content: "";
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: radial-gradient(
          circle at center,
          rgba(0, 0, 0, 0) 0%,
          rgba(0, 0, 0, 0.2) 80%,
          rgba(0, 0, 0, 0.8) 100%
        );
        pointer-events: none;
        z-index: 101;
      }
      
      .mode-button, button, input {
        background-color: #000 !important;
        color: #0f0 !important;
        border-color: #0f0 !important;
      }
      
      .mode-button-active {
        background-color: #0f0 !important;
        color: #000 !important;
      }
      
      .cursor {
        background-color: #0f0 !important;
      }
      
      .character-correct {
        background-color: transparent !important;
        color: #0f0 !important;
      }
      
      .character-incorrect {
        background-color: transparent !important;
        color: #f00 !important;
      }
      
      .character-current::after {
        background-color: #0f0 !important;
      }
      
      table th {
        background-color: #0f0 !important;
        color: #000 !important;
      }
    `}</style>
  );
};

export default CrtMode;
