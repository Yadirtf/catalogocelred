"use client";

import React from 'react';
import { useCatalog } from '../context/CatalogContext';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, EffectCoverflow, Keyboard } from 'swiper/modules';
import { Heart, Send, Eye, Cpu, Tv, Camera, Battery, Smartphone } from 'lucide-react';
import { useWindowSize } from '@/presentation/hooks/useWindowSize'; // Custom hook to handle SSR window sizes safely

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

export const CatalogSwiper: React.FC = () => {
  const { filteredProducts, favorites, toggleFavorite, setSelectedProduct } = useCatalog();
  const size = useWindowSize();
  const isMobile = (size.width || 0) < 768;

  // Generate WhatsApp Message
  const getWhatsAppLink = (productName: string, condition: string) => {
    const baseMessage = `Hola Celred, estoy interesado en el modelo *${productName}* (${condition}) que vi en tu catálogo en formato revista. ¿Está disponible?`;
    return `https://wa.me/573166541275?text=${encodeURIComponent(baseMessage)}`;
  };

  if (filteredProducts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 bg-neutral-50 dark:bg-neutral-900/10 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6">
        <Smartphone className="w-8 h-8 text-neutral-400 mb-4" />
        <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-1">No hay productos seleccionados</h3>
        <p className="text-xs text-neutral-500 max-w-sm">Prueba ajustando los filtros para ver la revista virtual.</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-12 py-6 select-none relative group/swiper">
      <Swiper
        modules={[Navigation, Pagination, EffectCoverflow, Keyboard]}
        effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={isMobile ? 1 : 1.4}
        coverflowEffect={{
          rotate: 15,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: false,
        }}
        keyboard={{ enabled: true }}
        pagination={{ clickable: true, dynamicBullets: true }}
        navigation={true}
        className="catalog-swiper rounded-3xl overflow-visible py-8 !pb-14"
      >
        {filteredProducts.map((product) => {
          const isFavorite = favorites.includes(product.id);
          return (
            <SwiperSlide key={product.id} className="transition-all duration-300">
              <div className="relative mx-auto max-w-3xl h-[590px] md:h-[550px] rounded-3xl overflow-hidden border border-neutral-200/60 dark:border-neutral-800/80 bg-gradient-to-br from-white to-neutral-50 dark:from-neutral-900 dark:to-neutral-950 shadow-2xl flex flex-col md:flex-row">
                
                {/* Left side: Phone Display */}
                <div className="relative md:w-1/2 bg-gradient-to-tr from-neutral-50 dark:from-neutral-950 to-neutral-100 dark:to-neutral-900/60 flex items-center justify-center p-8 overflow-hidden border-b md:border-b-0 md:border-r border-neutral-200/50 dark:border-neutral-800/40">
                  
                  {/* Decorative Radial Backdrop */}
                  <div className="absolute w-56 h-56 rounded-full bg-orange-500/[0.04] dark:bg-orange-500/[0.02] blur-3xl" />

                  {/* Condition Tag */}
                  <span className={`absolute top-6 left-6 px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-md ${
                    product.condition === 'Nuevo'
                      ? 'bg-emerald-500 text-white shadow-emerald-500/10'
                      : 'bg-indigo-500 text-white shadow-indigo-500/10'
                  }`}>
                    {product.condition}
                  </span>

                  {/* Favorite Button */}
                  <button
                    onClick={() => toggleFavorite(product.id)}
                    className={`absolute top-6 right-6 p-2.5 rounded-full border bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md hover:scale-110 active:scale-90 transition-all cursor-pointer shadow-sm ${
                      isFavorite
                        ? 'border-red-100 dark:border-red-950/20 text-red-500'
                        : 'border-neutral-200 dark:border-neutral-800 text-neutral-400 dark:text-neutral-500'
                    }`}
                  >
                    <Heart className={`w-4.5 h-4.5 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
                  </button>

                  {/* Device Image */}
                  <img
                    src={product.imagePath}
                    alt={product.name}
                    className="relative max-h-52 md:max-h-90 object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </div>

                {/* Right side: Magazine Specs and details */}
                <div className="md:w-1/2 p-8 flex flex-col justify-between">
                  <div>
                    {/* Brand tag */}
                    <span className="text-[10px] font-black uppercase tracking-widest text-orange-500 dark:text-orange-400">
                      {product.brand}
                    </span>
                    <h3 className="text-2xl font-black text-neutral-900 dark:text-white mt-1 leading-tight tracking-tight">
                      {product.name}
                    </h3>
                    <div className="w-10 h-1 bg-gradient-to-r from-orange-500 to-red-600 rounded-full mt-3 mb-6" />

                    {/* Specs Editorial Style */}
                    <ul className="space-y-4">
                      <li className="flex gap-3.5 items-start">
                        <div className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-900 text-neutral-500 flex-shrink-0">
                          <Camera className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest leading-none">Cámaras</p>
                          <p className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 mt-1">Trasera: {product.specs.rearCamera} | Frontal: {product.specs.frontCamera}</p>
                        </div>
                      </li>

                      <li className="flex gap-3.5 items-start">
                        <div className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-900 text-neutral-500 flex-shrink-0">
                          <Cpu className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest leading-none">Procesador</p>
                          <p className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 mt-1">{product.specs.processor}</p>
                        </div>
                      </li>

                      <li className="flex gap-3.5 items-start">
                        <div className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-900 text-neutral-500 flex-shrink-0">
                          <Tv className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest leading-none">Pantalla</p>
                          <p className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 mt-1">{product.specs.display}</p>
                        </div>
                      </li>

                      <li className="flex gap-3.5 items-start">
                        <div className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-900 text-neutral-500 flex-shrink-0">
                          <Battery className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest leading-none">Batería</p>
                          <p className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 mt-1">{product.specs.battery}</p>
                        </div>
                      </li>
                    </ul>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-850">
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="flex-1 py-3 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900 text-xs font-bold text-neutral-700 dark:text-neutral-300 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      <Eye className="w-4.5 h-4.5" />
                      Más detalles
                    </button>
                    <a
                      href={getWhatsAppLink(product.name, product.condition)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white text-xs font-black tracking-wide flex items-center justify-center gap-1.5 shadow-md shadow-orange-500/10 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5 rotate-45 relative -top-[1px]" />
                      Pedir ahora
                    </a>
                  </div>
                </div>

              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};
