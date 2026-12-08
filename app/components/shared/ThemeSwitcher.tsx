'use client';
import { useState, useEffect } from 'react';
import { Palette } from 'lucide-react';

export default function ThemeSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('app_theme') || 'light';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const changeTheme = (newTheme: string) => {
    setTheme(newTheme);
    localStorage.setItem('app_theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button onClick={() => setIsOpen(!isOpen)} className="p-2 rounded-full bg-bgCard border border-borderColor hover:opacity-80">
        <Palette className="w-5 h-5 text-primary" />
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-32 bg-bgCard border border-borderColor rounded-lg shadow-lg z-50 p-2">
          <button
            onClick={() => changeTheme('light')}
            className={`flex items-center w-full text-left px-3 py-1.5 text-sm rounded-md ${theme === 'light' ? 'bg-primary text-white' : 'hover:bg-slate-700/50'}`}
          >
            <span className="w-3.5 h-3.5 rounded-full bg-[#f8fafc] border border-slate-300 mr-2 shrink-0"></span>
            Light
          </button>

          <button
            onClick={() => changeTheme('blue')}
            className={`flex items-center w-full text-left px-3 py-1.5 text-sm rounded-md mt-1 ${theme === 'blue' ? 'bg-gray-500 text-white' : 'hover:bg-slate-200/50'}`}
          >
            <span className="w-3.5 h-3.5 rounded-full bg-[#3b82f6] border border-slate-100 mr-2 shrink-0"></span>
            Blue
          </button>
        </div>
      )}
    </div>
  );
}