import React from 'react';
import { HeartPulse, ShieldCheck, Activity } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-100 py-4 px-6 sticky top-0 z-10 shadow-sm" id="main-header">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-100">
            <HeartPulse className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">VitalAssist AI</h1>
            <div className="flex items-center text-[10px] uppercase tracking-widest text-indigo-500 font-bold">
              <ShieldCheck className="h-3 w-3 mr-1" />
              Accurate Health Intelligence
            </div>
          </div>
        </div>
        
        <div className="hidden sm:flex items-center space-x-6 text-sm font-medium text-gray-500">
          <div className="flex items-center hover:text-indigo-600 transition-colors cursor-default">
            <Activity className="h-4 w-4 mr-1 text-emerald-500" />
            Live Analysis
          </div>
          <div className="bg-emerald-50 px-3 py-1 rounded-full text-emerald-700 text-xs flex items-center">
            <span className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse mr-2"></span>
            System Ready
          </div>
        </div>
      </div>
    </header>
  );
};
