import React from 'react';
import { Moon, Sun, Monitor, Type } from 'lucide-react';

interface SettingsProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

const Settings: React.FC<SettingsProps> = ({ darkMode, setDarkMode }) => {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-8 transition-colors duration-200">
        <div className="flex items-center gap-3 mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
            <Monitor className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">Appearance Settings</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Customize how ConstructAI looks on your device.</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <label className="text-base font-medium text-slate-800 dark:text-white block">Theme Preference</label>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Switch between light and dark modes to reduce eye strain.
              </p>
            </div>
            <div className="flex bg-slate-100 dark:bg-slate-950 p-1 rounded-lg border border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setDarkMode(false)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  !darkMode
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <Sun className="w-4 h-4" /> Light
              </button>
              <button
                onClick={() => setDarkMode(true)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  darkMode
                    ? 'bg-slate-800 text-indigo-400 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <Moon className="w-4 h-4" /> Dark
              </button>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-start gap-4">
               <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
                  <Type className="w-5 h-5 text-slate-500 dark:text-slate-400" />
               </div>
               <div>
                  <h3 className="text-base font-medium text-slate-800 dark:text-white">Readability Mode</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-md">
                    The application is currently optimized for high contrast in input fields and softer backgrounds to prevent glare. This is active by default.
                  </p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;