"use client";

import React from 'react';
import { useCatalog } from '../context/CatalogContext';
import { ThemeToggle } from './ThemeToggle';
import { Smartphone, Heart, Sparkles, BookOpen } from 'lucide-react';

export const Header: React.FC = () => {
  const { favorites, viewMode, setViewMode } = useCatalog();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200/50 dark:border-neutral-800/40 bg-white/70 dark:bg-neutral-950/70 backdrop-blur-xl transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-tr from-orange-500 to-red-600 text-white shadow-lg shadow-orange-500/20">
            <Smartphone className="w-5.5 h-5.5" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-400 rounded-full animate-ping" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-2xl font-black tracking-tight text-neutral-900 dark:text-white uppercase font-sans">
                Cel<span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">Red</span>
              </span>
              <span className="px-1.5 py-0.5 text-[9px] font-bold text-white uppercase tracking-wider rounded-md bg-gradient-to-r from-orange-500 to-red-600">
                PRO
              </span>
            </div>
            <p className="text-[10px] text-neutral-500 dark:text-neutral-400 font-medium">Catálogo Virtual Interactivo</p>
          </div>
        </div>

        {/* Navigation & Controls */}
        <div className="flex items-center gap-3">
          
          {/* Catalog view switcher */}
          <div className="hidden sm:flex items-center bg-neutral-100 dark:bg-neutral-900 p-1 rounded-xl border border-neutral-200/60 dark:border-neutral-800/60">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-neutral-800 text-neutral-950 dark:text-white shadow-sm'
                  : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              Rejilla
            </button>
            <button
              onClick={() => setViewMode('magazine')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === 'magazine'
                  ? 'bg-white dark:bg-neutral-800 text-neutral-950 dark:text-white shadow-sm'
                  : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Revista
            </button>
          </div>

          {/* Favorites status */}
          <div className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 text-neutral-700 dark:text-neutral-300">
            <Heart className={`w-4 h-4 ${favorites.length > 0 ? 'fill-red-500 text-red-500 animate-pulse' : ''}`} />
            <span className="text-xs font-bold font-mono">{favorites.length}</span>
          </div>

          {/* Theme switcher */}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};
