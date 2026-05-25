"use client";

import React, { useState, useRef, useEffect } from 'react';
import { useCatalog } from '../context/CatalogContext';
import { X, Send, Heart, Copy, Check, Info, Cpu, Tv, Camera, Battery, ZoomIn, ZoomOut, Maximize2, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export const ProductModal: React.FC = () => {
  const { selectedProduct, setSelectedProduct, favorites, toggleFavorite, filteredProducts } = useCatalog();
  
  // States
  const [copied, setCopied] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const [isZoomed, setIsZoomed] = useState(false);

  // Lightbox States
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxZoom, setLightboxZoom] = useState(1);

  // Zoom Ref
  const containerRef = useRef<HTMLDivElement>(null);

  const isFavorite = selectedProduct ? favorites.includes(selectedProduct.id) : false;
  const currentIndex = selectedProduct ? filteredProducts.findIndex((p) => p.id === selectedProduct.id) : -1;

  // Close modal handler
  const handleClose = () => {
    setSelectedProduct(null);
    setIsZoomed(false);
    setIsLightboxOpen(false);
    setLightboxZoom(1);
  };

  // Generate WhatsApp Message
  const handleWhatsAppOrder = () => {
    if (!selectedProduct) return;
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
    if (!selectedProduct) return;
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

  // Prev/Next handlers
  const handlePrevProduct = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (currentIndex > 0) {
      setSelectedProduct(filteredProducts[currentIndex - 1]);
      setIsZoomed(false);
      setLightboxZoom(1);
    }
  };

  const handleNextProduct = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (currentIndex < filteredProducts.length - 1) {
      setSelectedProduct(filteredProducts[currentIndex + 1]);
      setIsZoomed(false);
      setLightboxZoom(1);
    }
  };

  // Keyboard Navigation & Escape handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedProduct) return;
      if (e.key === 'ArrowLeft') {
        handlePrevProduct();
      } else if (e.key === 'ArrowRight') {
        handleNextProduct();
      } else if (e.key === 'Escape') {
        if (isLightboxOpen) {
          setIsLightboxOpen(false);
          setLightboxZoom(1);
        } else {
          handleClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProduct, currentIndex, isLightboxOpen, filteredProducts]);

  // Handle Wheel Scroll zoom inside Lightbox
  const handleWheel = (e: React.WheelEvent) => {
    if (!isLightboxOpen) return;
    e.preventDefault();
    const zoomFactor = 0.25;
    const nextZoom = e.deltaY < 0 ? lightboxZoom + zoomFactor : lightboxZoom - zoomFactor;
    setLightboxZoom(Math.max(1, Math.min(4, nextZoom)));
  };

  if (!selectedProduct) return null;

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

        {/* Floating navigation buttons outside the modal (Desktop only) */}
        {currentIndex > 0 && (
          <button
            onClick={handlePrevProduct}
            className="fixed left-6 lg:left-12 top-1/2 -translate-y-1/2 z-50 p-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-white hover:scale-110 active:scale-95 shadow-xl transition-all cursor-pointer hidden md:flex"
            aria-label="Producto anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        {currentIndex < filteredProducts.length - 1 && (
          <button
            onClick={handleNextProduct}
            className="fixed right-6 lg:right-12 top-1/2 -translate-y-1/2 z-50 p-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-white hover:scale-110 active:scale-95 shadow-xl transition-all cursor-pointer hidden md:flex"
            aria-label="Producto siguiente"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.93, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.93, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          className="relative w-full max-w-5xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row max-h-[92vh] md:max-h-[88vh]"
        >
          
          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-500 hover:text-neutral-850 dark:hover:text-neutral-200 cursor-pointer shadow-sm"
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
              onClick={() => setIsLightboxOpen(true)}
              className="relative w-full h-[280px] md:h-[450px] flex items-center justify-center cursor-zoom-in overflow-hidden rounded-2xl group/modal-img"
            >
              <img
                src={selectedProduct.imagePath}
                alt={selectedProduct.name}
                className="max-h-64 md:max-h-[380px] object-contain drop-shadow-2xl transition-transform duration-100 ease-out"
                style={{
                  transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                  transform: isZoomed ? 'scale(2.0)' : 'scale(1)'
                }}
              />
              
              {/* Expand floating button overlay */}
              <div className="absolute inset-0 bg-neutral-900/5 group-hover/modal-img:bg-neutral-900/0 transition-colors duration-350 pointer-events-none" />
              
              <div className="absolute top-4 right-4 p-2.5 rounded-full bg-white/90 dark:bg-neutral-950/90 text-neutral-600 dark:text-neutral-355 opacity-0 group-hover/modal-img:opacity-100 transition-opacity duration-300 shadow-md">
                <Maximize2 className="w-4.5 h-4.5" />
              </div>
            </div>
            
            {/* Zoom helper label */}
            <div className="absolute bottom-6 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 text-[10px] text-neutral-500 dark:text-neutral-400 font-semibold tracking-wide backdrop-blur-sm pointer-events-none">
              <Info className="w-3.5 h-3.5" />
              Pasa el cursor para zoom rápido • Clic para pantalla completa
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

      {/* Lightbox Visor de Pantalla Completa */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-neutral-950/96 backdrop-blur-2xl p-4 select-none"
            onWheel={handleWheel}
          >
            {/* Header of Lightbox */}
            <div className="w-full max-w-7xl flex items-center justify-between py-2.5 px-4 z-10">
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest text-orange-500">
                  {selectedProduct.brand}
                </span>
                <h4 className="text-sm font-bold text-white leading-none mt-1">
                  {selectedProduct.name}
                </h4>
              </div>
              
              <button
                onClick={() => {
                  setIsLightboxOpen(false);
                  setLightboxZoom(1);
                }}
                className="p-2.5 rounded-full bg-white/10 text-neutral-300 hover:text-white hover:bg-white/20 transition-all cursor-pointer shadow-sm"
                aria-label="Cerrar visor"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Interactive Image Showcase */}
            <div className="relative flex-grow w-full flex items-center justify-center overflow-hidden">
              
              {/* Prev Arrow */}
              {currentIndex > 0 && (
                <button
                  onClick={handlePrevProduct}
                  className="absolute left-4 lg:left-8 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  aria-label="Producto anterior"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              )}

              {/* Zoomable Image Wrapper */}
              <div className="relative w-full h-full flex items-center justify-center">
                <motion.img
                  src={selectedProduct.imagePath}
                  alt={selectedProduct.name}
                  drag={lightboxZoom > 1}
                  // Allow panning within calculated boundary constraints
                  dragConstraints={{
                    left: -200 * (lightboxZoom - 1),
                    right: 200 * (lightboxZoom - 1),
                    top: -200 * (lightboxZoom - 1),
                    bottom: 200 * (lightboxZoom - 1)
                  }}
                  dragElastic={0.15}
                  animate={{
                    scale: lightboxZoom,
                    x: lightboxZoom === 1 ? 0 : undefined,
                    y: lightboxZoom === 1 ? 0 : undefined
                  }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  className={`max-h-[72vh] max-w-[85vw] object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.6)] select-none ${
                    lightboxZoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'
                  }`}
                  onClick={() => {
                    if (lightboxZoom === 1) {
                      setLightboxZoom(2);
                    } else {
                      setLightboxZoom(1);
                    }
                  }}
                />
              </div>

              {/* Next Arrow */}
              {currentIndex < filteredProducts.length - 1 && (
                <button
                  onClick={handleNextProduct}
                  className="absolute right-4 lg:right-8 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  aria-label="Producto siguiente"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}
            </div>

            {/* Controls Pill Bar */}
            <div className="mb-2 z-10 flex items-center gap-4 bg-neutral-900/80 border border-neutral-850 px-5 py-2.5 rounded-2xl backdrop-blur-md">
              <button
                disabled={lightboxZoom <= 1}
                onClick={() => setLightboxZoom(prev => Math.max(1, prev - 0.5))}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-white disabled:opacity-40 disabled:hover:text-neutral-450 transition-all cursor-pointer"
                aria-label="Alejar"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              
              <span className="text-[10px] font-black text-neutral-300 font-mono min-w-[32px] text-center">
                {Math.round(lightboxZoom * 100)}%
              </span>
              
              <button
                disabled={lightboxZoom >= 4}
                onClick={() => setLightboxZoom(prev => Math.min(4, prev + 0.5))}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-white disabled:opacity-40 disabled:hover:text-neutral-450 transition-all cursor-pointer"
                aria-label="Acercar"
              >
                <ZoomIn className="w-4 h-4" />
              </button>

              <div className="w-[1px] h-4 bg-neutral-850" />

              <button
                onClick={() => setLightboxZoom(1)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-white transition-all cursor-pointer"
                title="Restablecer"
                aria-label="Restablecer zoom"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Visual Guide helper */}
            <p className="text-[9px] text-neutral-500 font-bold mb-2 uppercase tracking-widest text-center">
              Desplázate, haz pinza o haz clic para zoom. Arrastra para mover la imagen.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </AnimatePresence>
  );
};
