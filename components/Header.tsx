import React from 'react';
import { Cross, Activity } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <div className="relative border-b border-blue-100 bg-white/50 p-8 md:p-12 text-center">
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600"></div>
      
      <div className="flex flex-col items-center justify-center gap-4">
        <div className="bg-blue-600 text-white p-4 rounded-2xl shadow-lg shadow-blue-200 mb-2">
          <Cross size={40} strokeWidth={2.5} />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            PLANET PHARMACEUTICALS <span className="text-blue-600">(U) LTD</span>
          </h1>
          <div className="flex items-center justify-center gap-2 text-blue-600/80 font-medium tracking-wide text-sm md:text-base uppercase">
            <Activity size={16} />
            <span>Trustworthy</span>
            <span className="w-1 h-1 bg-blue-300 rounded-full"></span>
            <span>Hygienic</span>
            <span className="w-1 h-1 bg-blue-300 rounded-full"></span>
            <span>Reliable</span>
          </div>
        </div>
      </div>
    </div>
  );
};