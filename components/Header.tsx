import React from 'react';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';

interface HeaderProps {
  machineName?: string;
  onBack?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ machineName, onBack }) => {
  return (
    <header className="flex-shrink-0 bg-gray-800 border-b border-gray-700">
      <div className="flex items-center justify-between h-16 px-6">
        <div className="flex items-center space-x-4">
          {onBack && (
            <button onClick={onBack} className="p-1 rounded-full text-gray-400 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-brand-primary">
              <ArrowLeftIcon />
            </button>
          )}
          <h1 className="text-xl font-semibold text-white">
            {machineName ? machineName : 'Factory Dashboard'}
          </h1>
        </div>
        <div className="flex items-center space-x-4">
            <span className="relative inline-block">
                <svg className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-status-critical ring-2 ring-gray-800"></span>
            </span>
            <img className="h-8 w-8 rounded-full object-cover" src="https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/caramel.jpeg" alt="User" />
        </div>
      </div>
    </header>
  );
};