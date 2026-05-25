"use client";

import React from 'react';
import { Product } from '@/domain/entities/Product';
import { useCatalog } from '../context/CatalogContext';
import { Heart, Cpu, Eye, Send, Battery, Tv } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { favorites, toggleFavorite, setSelectedProduct, viewDensity } = useCatalog();
  const isFavorite = favorites.includes(product.id);

  // Generate WhatsApp Message
  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering open modal
    const baseMessage = `Hola Celred, estoy interesado en el modelo *${product.name}* (${product.condition}) que vi en tu catálogo virtual. ¿Está disponible?`;
    const encodedMessage = encodeURIComponent(baseMessage);
    window.open(`https://wa.me/573166541275?text=${encodedMessage}`, '_blank');
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      onClick={() => setSelectedProduct(product)}
      className="group relative flex flex-col h-full bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800/60 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-orange-500/[0.04] hover:border-neutral-300 dark:hover:border-neutral-700/80 transition-all duration-300 cursor-pointer"
    >
      {/* Badges / Header of Card */}
      <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-center pointer-events-none">
        
        {/* Condition Tag */}
        <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider shadow-sm pointer-events-auto ${
          product.condition === 'Nuevo'
            ? 'bg-emerald-500 text-white shadow-emerald-500/10'
            : 'bg-indigo-500 text-white shadow-indigo-500/10'
        }`}>
          {product.condition}
        </span>

        {/* Favorite Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(product.id);
          }}
          className={`p-2.5 rounded-full border bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md hover:scale-110 active:scale-90 transition-all pointer-events-auto cursor-pointer shadow-sm ${
            isFavorite
              ? 'border-red-100 dark:border-red-950/20 text-red-500'
              : 'border-neutral-200 dark:border-neutral-800 text-neutral-400 dark:text-neutral-500 hover:text-red-500'
          }`}
          aria-label="Add to favorites"
        >
          <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-red-500' : ''}`} />
        </button>
      </div>

      {/* Image Gallery Showcase */}
      <div className={`relative flex items-center justify-center p-8 bg-gradient-to-b from-neutral-50 dark:from-neutral-950 to-transparent overflow-hidden transition-all duration-300 ${
        viewDensity === 'detailed' ? 'min-h-[300px]' : 'min-h-[240px]'
      }`}>
        
        {/* Glow Background Effect */}
        <div className="absolute w-44 h-44 rounded-full bg-orange-500/5 dark:bg-orange-500/3 blur-3xl group-hover:scale-125 transition-transform duration-500" />
        
        {/* Phone Image */}
        <img
          src={product.imagePath}
          alt={product.name}
          className={`relative object-contain drop-shadow-xl transition-transform duration-500 ease-out ${
            viewDensity === 'detailed'
              ? 'max-h-60 group-hover:scale-110'
              : 'max-h-44 group-hover:scale-106'
          }`}
          loading="lazy"
        />
      </div>

      {/* Product Content Details */}
      <div className="flex flex-col flex-grow p-6">
        
        {/* Brand & Title */}
        <div className="mb-2">
          <span className="text-[10px] font-black uppercase tracking-widest text-orange-500 dark:text-orange-400/80">
            {product.brand}
          </span>
          <h3 className="text-base font-bold text-neutral-900 dark:text-white group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors line-clamp-1 mt-0.5">
            {product.name}
          </h3>
        </div>

        {/* Specs Overview Grid */}
        <div className="grid grid-cols-2 gap-2 mt-2 mb-5">
          <div className="flex items-center gap-2 p-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-900">
            <Tv className="w-3.5 h-3.5 text-neutral-400 flex-shrink-0" />
            <span className="text-[10px] font-semibold text-neutral-600 dark:text-neutral-400 line-clamp-1">
              {product.specs.display.replace('Panel ', '').replace('Pantalla ', '')}
            </span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-900">
            <Cpu className="w-3.5 h-3.5 text-neutral-400 flex-shrink-0" />
            <span className="text-[10px] font-semibold text-neutral-600 dark:text-neutral-400 line-clamp-1">
              {product.specs.processor}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 mt-auto">
          {/* Detail Button */}
          <button
            onClick={() => setSelectedProduct(product)}
            className="flex-1 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-xs font-bold text-neutral-700 dark:text-neutral-300 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            Detalles
          </button>
          
          {/* WhatsApp Direct Order Button */}
          <button
            onClick={handleWhatsAppClick}
            className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white text-xs font-black tracking-wide flex items-center justify-center gap-1.5 shadow-sm shadow-orange-500/10 hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
          >
            <Send className="w-3 h-3 rotate-45 relative -top-[1px]" />
            Pedir
          </button>
        </div>
      </div>
    </motion.div>
  );
};
