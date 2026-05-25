"use client";

import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark'); // Dark mode by default for premium tech aesthetic

  useEffect(() => {
    // Check local storage or default to dark
    const savedTheme = localStorage.getItem('celred-theme');
    if (savedTheme === 'light') {
      setTheme('light');
      document.documentElement.classList.remove('dark');
    } else {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (theme === 'dark') {
      setTheme('light');
      localStorage.setItem('celred-theme', 'light');
      document.documentElement.classList.remove('dark');
    } else {
      setTheme('dark');
      localStorage.setItem('celred-theme', 'dark');
      document.documentElement.classList.add('dark');
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2.5 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md hover:bg-neutral-100 dark:hover:bg-neutral-800/80 hover:scale-105 active:scale-95 transition-all text-neutral-800 dark:text-neutral-200 shadow-sm cursor-pointer"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? <Moon className="w-5 h-5 transition-transform rotate-0" /> : <Sun className="w-5 h-5 transition-transform rotate-0" />}
    </button>
  );
};
