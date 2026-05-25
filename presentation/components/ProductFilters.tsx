"use client";

import React from 'react';
import { useCatalog } from '../context/CatalogContext';
import { Search, X, Grid, BookOpen } from 'lucide-react';

export const ProductFilters: React.FC = () => {
  const {
    brands,
    search,
    setSearch,
    selectedBrand,
    setSelectedBrand,
    selectedCondition,
    setSelectedCondition,
    viewMode,
    setViewMode,
    viewDensity,
    setViewDensity,
  } = useCatalog();

  return (
    <div className="space-y-6 bg-white dark:bg-neutral-900/40 p-6 rounded-3xl border border-neutral-200/50 dark:border-neutral-800/40 shadow-sm backdrop-blur-md">
      
      {/* Top Controls: Search and Condition */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-center">
        
        {/* Search Input */}
        <div className="lg:col-span-2 relative">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-neutral-400">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar modelo, procesador, pantalla..."
            className="w-full pl-12 pr-10 py-3.5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-orange-500/55 dark:focus:ring-orange-500/33 focus:border-orange-500 transition-all text-sm font-medium"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute inset-y-0 right-3 flex items-center pr-1 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Condition Toggles */}
        <div className="flex gap-2">
          {(['all', 'Nuevo', 'Seminuevo'] as const).map((cond) => {
            const labels = { all: 'Todos', Nuevo: 'Nuevos', Seminuevo: 'Seminuevos' };
            const isActive = selectedCondition === cond;
            return (
              <button
                key={cond}
                onClick={() => setSelectedCondition(cond)}
                className={`flex-1 py-3.5 px-4 rounded-2xl text-xs font-bold tracking-wide transition-all border cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white border-transparent shadow-md shadow-orange-500/10'
                    : 'bg-neutral-50 dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800/50'
                }`}
              >
                {labels[cond]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Brand Tabs (Horizontal Scroll) */}
      <div>
        <h4 className="text-xs font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest mb-3.5 px-1">Marcas</h4>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-neutral-200 dark:scrollbar-thumb-neutral-800">
          
          {/* Brand "All" */}
          <button
            onClick={() => setSelectedBrand('all')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border cursor-pointer ${
              selectedBrand === 'all'
                ? 'bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 border-transparent shadow-sm'
                : 'bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-900'
            }`}
          >
            Todas
          </button>

          {/* Individual Brands */}
          {brands.map((brand) => {
            const isActive = selectedBrand.toLowerCase() === brand.toLowerCase();
            return (
              <button
                key={brand}
                onClick={() => setSelectedBrand(brand)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border cursor-pointer ${
                  isActive
                    ? 'bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 border-transparent shadow-sm'
                    : 'bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-900'
                }`}
              >
                {brand}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Layout Switcher */}
      <div className="flex sm:hidden justify-between items-center pt-2 border-t border-neutral-100 dark:border-neutral-800/40">
        <span className="text-xs font-semibold text-neutral-500">Formato del Catálogo</span>
        <div className="flex bg-neutral-100 dark:bg-neutral-950 p-1 rounded-xl border border-neutral-200/60 dark:border-neutral-800/60">
          <button
            onClick={() => setViewMode('grid')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              viewMode === 'grid'
                ? 'bg-white dark:bg-neutral-850 text-neutral-950 dark:text-white shadow-sm'
                : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200'
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            Rejilla
          </button>
          <button
            onClick={() => setViewMode('magazine')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              viewMode === 'magazine'
                ? 'bg-white dark:bg-neutral-850 text-neutral-950 dark:text-white shadow-sm'
                : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Revista
          </button>
        </div>
      </div>

      {/* Grid view density switcher */}
      {viewMode === 'grid' && (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-4 border-t border-neutral-100 dark:border-neutral-800/40">
          <div className="flex flex-col">
            <span className="text-xs font-extrabold text-neutral-800 dark:text-neutral-200 uppercase tracking-wider">Tamaño del Catálogo</span>
            <p className="text-[10px] text-neutral-450 dark:text-neutral-500 font-medium">Ajusta las dimensiones de las tarjetas del catálogo</p>
          </div>
          <div className="flex bg-neutral-100 dark:bg-neutral-950 p-1 rounded-xl border border-neutral-200/60 dark:border-neutral-800/60 self-stretch sm:self-auto">
            <button
              onClick={() => setViewDensity('compact')}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                viewDensity === 'compact'
                  ? 'bg-white dark:bg-neutral-850 text-neutral-950 dark:text-white shadow-sm'
                  : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200'
              }`}
            >
              <span className="grid grid-cols-2 gap-[2px] w-3 h-3">
                <span className="bg-current rounded-[1px] opacity-75"></span>
                <span className="bg-current rounded-[1px] opacity-75"></span>
                <span className="bg-current rounded-[1px] opacity-75"></span>
                <span className="bg-current rounded-[1px] opacity-75"></span>
              </span>
              Compacto
            </button>
            <button
              onClick={() => setViewDensity('detailed')}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                viewDensity === 'detailed'
                  ? 'bg-white dark:bg-neutral-850 text-neutral-950 dark:text-white shadow-sm'
                  : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200'
              }`}
            >
              <span className="grid grid-cols-1 gap-[2px] w-3.5 h-3">
                <span className="bg-current rounded-[1px] h-[4px] opacity-75"></span>
                <span className="bg-current rounded-[1px] h-[4px] opacity-75"></span>
              </span>
              Detallado
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
