import React from 'react';
import { ShieldCheck, LayoutDashboard, Sun, Moon, AlertTriangle } from 'lucide-react';
import { View } from '../types';

interface NavbarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, setCurrentView, isDarkMode, toggleTheme }) => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center cursor-pointer" onClick={() => setCurrentView(View.HOME)}>
            <ShieldCheck className="h-8 w-8 text-brand-600 dark:text-brand-500" />
            <span className="ml-2 text-xl font-bold text-gray-900 dark:text-white tracking-tight">
              TruthShield
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setCurrentView(View.HOME)}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                currentView === View.HOME
                  ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/20 dark:text-brand-400'
                  : 'text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white'
              }`}
            >
              Detector
            </button>
            <button
              onClick={() => setCurrentView(View.DASHBOARD)}
              className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                currentView === View.DASHBOARD
                  ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/20 dark:text-brand-400'
                  : 'text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 mr-2" />
              Dashboard
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-500 dark:text-gray-400"
              aria-label="Toggle theme"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
