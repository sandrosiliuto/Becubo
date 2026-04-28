import React from 'react';

export const Logo = ({ className = "w-32", color = "currentColor" }: { className?: string; color?: string }) => {
  return (
    <svg 
      viewBox="0 0 300 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
    >
      <text 
        x="80" 
        y="70" 
        fontFamily="'Nunito Sans', sans-serif" 
        fontWeight="900" 
        fontSize="60" 
        fill={color}
        letterSpacing="-3"
      >
        BeCubo
      </text>
      <path 
        className="cube-outline"
        d="M20 30L50 15L80 30V60L50 75L20 60V30Z" 
        stroke={color} 
        strokeWidth="4" 
        strokeLinejoin="round"
      />
      <path 
        className="cube-inner"
        d="M20 30L50 45M50 45L80 30M50 45V75" 
        stroke={color} 
        strokeWidth="3" 
        strokeLinecap="round"
      />
    </svg>
  );
};
