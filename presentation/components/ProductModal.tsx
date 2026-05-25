"use client";

import React, { useState, useRef } from 'react';
import { useCatalog } from '../context/CatalogContext';
import { X, Send, Heart, Share2, Copy, Check, Info, Cpu, Tv, Camera, Battery } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export const ProductModal: React.FC = () => {
  const { selectedProduct, setSelectedProduct, favorites, toggleFavorite } = useCatalog();
  
  // States
  const [copied, setCopied] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const [isZoomed, setIsZoomed] = useState(false);

  // Zoom Ref
  const containerRef = useRef<HTMLDivElement>(null);

  if (!selectedProduct) return null;

  const isFavorite = favorites.includes(selectedProduct.id);

  // Close modal handler
  const handleClose = () => {
    setSelectedProduct(null);
    setIsZoomed(false);
  };

  // Generate WhatsApp Message
  const handleWhatsAppOrder = () => {
    // Confetti effect!
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#f97316', '#dc2626', '#ffffff', '#22c55e']
    });

    const baseMessage = `Hola Celred, estoy interesado en comprar el modelo *${selectedProduct.name}* (${selectedProduct.condition}) que vi en tu catálogo virtual. ¿Cuáles son los métodos de pago?`;
    const encodedMessage = encodeURIComponent(baseMessage);
    setTimeout(() => {
      window.open(`https://wa.me/573166541275?text=${encodedMessage}`, '_blank');
    }, 450);
  };

  // Share Link copy handler
  const handleCopyLink = () => {
    // Generate individual shareable link (uses slug)
    const shareUrl = `${window.location.origin}/productos/${selectedProduct.slug}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // Handle Mouse Zoom movement
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-neutral-950/80 backdrop-blur-xl"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.93, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.93, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          className="relative w-full max-w-4xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row max-h-[90vh] md:max-h-[85vh]"
        >
          
          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 cursor-pointer shadow-sm"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Panel: Media Zoom Showcase */}
          <div className="md:w-1/2 bg-gradient-to-tr from-neutral-50 dark:from-neutral-950 to-neutral-100 dark:to-neutral-900/60 p-8 flex items-center justify-center relative overflow-hidden border-b md:border-b-0 md:border-r border-neutral-200 dark:border-neutral-800 select-none">
            
            {/* Visual glow background */}
            <div className="absolute w-72 h-72 rounded-full bg-orange-500/[0.04] blur-3xl" />
            
            {/* Favorite button */}
            <button
              onClick={() => toggleFavorite(selectedProduct.id)}
              className={`absolute top-6 left-6 p-2.5 rounded-full border bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md hover:scale-110 active:scale-90 transition-all cursor-pointer shadow-sm z-10 ${
                isFavorite
                  ? 'border-red-100 dark:border-red-950/20 text-red-500'
                  : 'border-neutral-200 dark:border-neutral-800 text-neutral-400 dark:text-neutral-500'
              }`}
            >
              <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500' : ''}`} />
            </button>

            {/* Micro zoom container */}
            <div
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              className="relative w-full h-80 flex items-center justify-center cursor-zoom-in overflow-hidden rounded-2xl"
            >
              <img
                src={selectedProduct.imagePath}
                alt={selectedProduct.name}
                className="max-h-72 object-contain drop-shadow-2xl transition-transform duration-100 ease-out"
                style={{
                  transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                  transform: isZoomed ? 'scale(2.2)' : 'scale(1)'
                }}
              />
            </div>
            
            {/* Zoom helper label */}
            <div className="absolute bottom-6 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 text-[10px] text-neutral-500 font-semibold tracking-wide backdrop-blur-sm pointer-events-none">
              <Info className="w-3.5 h-3.5" />
              Pasa el cursor para hacer zoom interactivo
            </div>
          </div>

          {/* Right Panel: Content Details */}
          <div className="md:w-1/2 p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-none">
            
            {/* Upper details */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-orange-500 dark:text-orange-400">
                  {selectedProduct.brand}
                </span>
                <span className="text-neutral-300 dark:text-neutral-700">&bull;</span>
                <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider text-white ${
                  selectedProduct.condition === 'Nuevo' ? 'bg-emerald-500' : 'bg-indigo-500'
                }`}>
                  {selectedProduct.condition}
                </span>
              </div>
              
              <h2 className="text-2xl font-black text-neutral-900 dark:text-white leading-tight tracking-tight">
                {selectedProduct.name}
              </h2>

              <div className="w-12 h-1 bg-gradient-to-r from-orange-500 to-red-600 rounded-full mt-4 mb-6" />

              {/* Specs detailed section */}
              <h3 className="text-xs font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest mb-4">Especificaciones Técnicas</h3>
              
              <div className="grid grid-cols-1 gap-3.5">
                
                <div className="flex gap-4 items-start p-3.5 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850">
                  <div className="p-2 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400">
                    <Camera className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-neutral-400 dark:text-neutral-500 uppercase tracking-widest leading-none">Cámaras</p>
                    <p className="text-xs font-bold text-neutral-800 dark:text-neutral-200 mt-1.5">
                      Trasera: {selectedProduct.specs.rearCamera} <br />
                      Frontal: {selectedProduct.specs.frontCamera}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start p-3.5 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850">
                  <div className="p-2 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400">
                    <Cpu className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-neutral-400 dark:text-neutral-500 uppercase tracking-widest leading-none">Procesador</p>
                    <p className="text-xs font-bold text-neutral-800 dark:text-neutral-200 mt-1.5">{selectedProduct.specs.processor}</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start p-3.5 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850">
                  <div className="p-2 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400">
                    <Tv className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-neutral-400 dark:text-neutral-500 uppercase tracking-widest leading-none">Pantalla</p>
                    <p className="text-xs font-bold text-neutral-800 dark:text-neutral-200 mt-1.5">{selectedProduct.specs.display}</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start p-3.5 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850">
                  <div className="p-2 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400">
                    <Battery className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-neutral-400 dark:text-neutral-500 uppercase tracking-widest leading-none">Batería</p>
                    <p className="text-xs font-bold text-neutral-800 dark:text-neutral-200 mt-1.5">{selectedProduct.specs.battery}</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Lower panel buttons */}
            <div className="mt-8 space-y-3">
              
              {/* WhatsApp direct buy button */}
              <button
                onClick={handleWhatsAppOrder}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white text-sm font-black tracking-wide flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer"
              >
                <Send className="w-4 h-4 rotate-45 relative -top-[1px]" />
                Consultar disponibilidad por WhatsApp
              </button>

              {/* Share actions */}
              <div className="flex gap-2">
                <button
                  onClick={handleCopyLink}
                  className="flex-1 py-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-xs font-bold text-neutral-700 dark:text-neutral-300 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-green-500" />
                      ¡Enlace copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copiar enlace de producto
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
