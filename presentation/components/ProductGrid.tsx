"use client";

import React from 'react';
import { useCatalog } from '../context/CatalogContext';
import { ProductCard } from './ProductCard';
import { AnimatePresence, motion } from 'framer-motion';
import { Smartphone, RefreshCw } from 'lucide-react';

export const ProductGrid: React.FC = () => {
  const { filteredProducts, isLoading, setSearch, setSelectedBrand, setSelectedCondition, viewDensity } = useCatalog();

  const handleResetFilters = () => {
    setSearch('');
    setSelectedBrand('all');
    setSelectedCondition('all');
  };

  if (isLoading && filteredProducts.length === 0) {
    return (
      <div className={`grid gap-8 transition-all duration-500 ${
        viewDensity === 'detailed'
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3'
          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
      }`}>
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className={`flex flex-col bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 rounded-3xl overflow-hidden animate-pulse p-6 transition-all duration-300 ${
              viewDensity === 'detailed' ? 'h-[500px]' : 'h-[450px]'
            }`}
          >
            <div className="w-20 h-5 bg-neutral-200 dark:bg-neutral-800 rounded-full mb-6" />
            <div className="flex-grow flex items-center justify-center p-8 bg-neutral-50 dark:bg-neutral-950 rounded-2xl mb-6">
              <div className="w-32 h-40 bg-neutral-200 dark:bg-neutral-800 rounded-2xl" />
            </div>
            <div className="w-16 h-3 bg-neutral-200 dark:bg-neutral-800 rounded mb-2" />
            <div className="w-40 h-5 bg-neutral-200 dark:bg-neutral-800 rounded mb-4" />
            <div className="grid grid-cols-2 gap-2 mb-6">
              <div className="h-8 bg-neutral-200 dark:bg-neutral-800 rounded-xl" />
              <div className="h-8 bg-neutral-200 dark:bg-neutral-800 rounded-xl" />
            </div>
            <div className="flex gap-2 mt-auto">
              <div className="flex-1 h-10 bg-neutral-200 dark:bg-neutral-800 rounded-xl" />
              <div className="flex-1 h-10 bg-neutral-200 dark:bg-neutral-800 rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="relative min-h-[400px]">
      
      {/* Pending transition overlay indicator */}
      {isLoading && (
        <div className="absolute top-2 right-2 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-500/10 text-orange-500 text-[10px] font-bold animate-pulse">
          <RefreshCw className="w-3 h-3 animate-spin" />
          Filtrando...
        </div>
      )}

      <AnimatePresence mode="popLayout">
        {filteredProducts.length === 0 ? (
          <motion.div
            key="empty-state"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center justify-center text-center py-20 bg-white dark:bg-neutral-900/20 border border-dashed border-neutral-200 dark:border-neutral-850 rounded-3xl px-6"
          >
            <div className="p-4 rounded-full bg-neutral-100 dark:bg-neutral-900 text-neutral-400 mb-4">
              <Smartphone className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-1.5">No encontramos modelos</h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-sm mb-6">
              Intenta cambiar la búsqueda o eliminar los filtros seleccionados para explorar otros celulares.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-5 py-2.5 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-bold transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              Restablecer filtros
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="grid-layout"
            className={`grid gap-8 transition-all duration-500 ${
              viewDensity === 'detailed'
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
            }`}
          >
            {filteredProducts.map((product) => (
              <div key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
