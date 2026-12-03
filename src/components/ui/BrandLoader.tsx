import React from 'react';
import { Loader2 } from 'lucide-react';

interface BrandLoaderProps {
  title?: string;
  subtitle?: string;
  minHeightClass?: string;
}

export const BrandLoader: React.FC<BrandLoaderProps> = ({
  title = 'VESSEL LIBRARY',
  subtitle = 'Loading Maritime Fleet System...',
  minHeightClass = 'min-h-[65vh]',
}) => {
  return (
    <div className={`${minHeightClass} flex flex-col items-center justify-center space-y-4 font-sans animate-in fade-in duration-150`}>
      <div className="relative flex items-center justify-center">
        <div className="absolute -inset-1.5 rounded-2xl bg-ocean-500/20 animate-pulse" />
        <img
          src="/logo.png"
          alt="VESSEL LIBRARY Logo"
          className="relative w-16 h-16 rounded-2xl object-contain shadow-lg"
        />
        <div className="absolute -bottom-1.5 -right-1.5 bg-white rounded-full p-0.5 shadow-sm">
          <Loader2 className="w-5 h-5 text-ocean-600 animate-spin" />
        </div>
      </div>
      <div className="text-center space-y-1">
        <h2 className="text-base font-extrabold text-navy-900 tracking-wider uppercase">{title}</h2>
        <p className="text-xs text-slate-500 font-medium">{subtitle}</p>
      </div>
    </div>
  );
};

export default BrandLoader;

