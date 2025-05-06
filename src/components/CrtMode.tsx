
import React from 'react';

interface CrtModeProps {
  active: boolean;
}

const CrtMode: React.FC<CrtModeProps> = ({ active }) => {
  if (!active) return null;

  return (
    <>
      <style>
        {`
          body {
            position: relative;
          }
          
          body::before {
            content: "";
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.1) 50%, rgba(0, 0, 0, 0));
            background-size: 100% 2px;
            z-index: 999;
            pointer-events: none;
            animation: scanline 10ms linear infinite;
          }
          
          @keyframes scanline {
            0% {
              background-position: 0 0;
            }
            100% {
              background-position: 0 2px;
            }
          }
          
          .crt-mode {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 998;
          }
          
          .crt-flicker {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.03);
            opacity: 0;
            pointer-events: none;
            z-index: 999;
            animation: flicker 0.3s infinite;
          }
          
          @keyframes flicker {
            0% { opacity: 0; }
            50% { opacity: 0; }
            51% { opacity: 0.1; }
            52% { opacity: 0; }
            100% { opacity: 0; }
          }
        `}
      </style>
      <div className="crt-mode">
        <div className="crt-flicker"></div>
      </div>
    </>
  );
};

export default CrtMode;
