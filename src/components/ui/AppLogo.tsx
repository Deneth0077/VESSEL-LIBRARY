import React from 'react';
import Link from 'next/link';

interface AppLogoProps {
  className?: string;
  iconOnly?: boolean;
}

export const AppLogo: React.FC<AppLogoProps> = ({ className = '', iconOnly = false }) => {
  return (
    <Link href="/" className={`inline-flex items-center gap-2.5 group focus:outline-none ${className}`}>
      <img
        src="/logo.png"
        alt="VESSEL LIBRARY Logo"
        className="w-10 h-10 rounded-lg object-contain shrink-0 shadow-xs transition-transform group-hover:scale-105"
      />
      {!iconOnly && (
        <div className="flex flex-col">
          <span className="font-bold text-navy-800 tracking-tight text-lg leading-none uppercase font-sans">
            VESSEL LIBRARY
          </span>
          <span className="text-[10px] font-semibold text-ocean-600 tracking-widest uppercase mt-0.5">
            Maritime System
          </span>
        </div>
      )}
    </Link>
  );
};

export default AppLogo;
