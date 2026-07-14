import React from 'react';
import logoImg from '../assets/logo.png';

const Logo = ({ className = "h-14", showText = true }) => {
  return (
    <div className={`flex items-center ${className}`}>
      <img 
        src={logoImg} 
        alt="Al-Baraka Associates Logo" 
        className="h-full w-auto object-contain rounded-md" 
      />
    </div>
  );
};

export default Logo;
