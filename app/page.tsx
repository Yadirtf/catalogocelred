"use client";

import React from 'react';
import { useCatalog } from '@/presentation/context/CatalogContext';
import { Header } from '@/presentation/components/Header';
import { ProductFilters } from '@/presentation/components/ProductFilters';
import { ProductGrid } from '@/presentation/components/ProductGrid';
import { CatalogSwiper } from '@/presentation/components/CatalogSwiper';
import { ProductModal } from '@/presentation/components/ProductModal';
import { Footer } from '@/presentation/components/Footer';
import { Sparkles, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const { viewMode, filteredProducts } = useCatalog();

  return (
    <div className="flex flex-col min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white transition-colors duration-300">
      
      {/* Header component */}
      <Header />

      {/* Main Container */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-8">
        
        {/* Hero Section */}
        <section className="text-center space-y-4 max-w-3xl mx-auto py-4 md:py-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-500/10 text-orange-500 text-[10px] font-black uppercase tracking-wider"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Inventario Disponible 2026
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight"
          >
            Encuentra tu próximo <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-red-500 to-pink-600">
              Smartphone
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm md:text-base text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto leading-relaxed"
          >
            Celulares nuevos y seminuevos garantizados 100% funcionales. Explora nuestro catálogo virtual de lujo y haz tu pedido en un solo clic.
          </motion.p>
        </section>

        {/* Filters Panel */}
        <section>
          <ProductFilters />
        </section>

        {/* Catalog Showcase (Grid or Swiper) */}
        <section className="py-2">
          {viewMode === 'grid' ? (
            <ProductGrid />
          ) : (
            <CatalogSwiper />
          )}
        </section>

      </main>

      {/* Product Detail Popup Overlay */}
      <ProductModal />

      {/* Floating WhatsApp CTA */}
      <a
        href="https://wa.me/573166541275?text=Hola%20Celred,%20tengo%20una%20pregunta%20general%20sobre%20los%20celulares%20del%20cat%C3%A1logo"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-30 p-4 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-xl shadow-green-500/20 hover:scale-108 active:scale-95 transition-all flex items-center justify-center cursor-pointer group"
        aria-label="Contact support"
      >
        <MessageCircle className="w-6 h-6 fill-white text-green-500" />
        <span className="absolute right-full mr-3 py-1.5 px-3 rounded-xl bg-neutral-900/90 text-white text-[10px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-md backdrop-blur-sm">
          ¿Alguna duda? Escríbenos
        </span>
      </a>

      {/* Footer component */}
      <Footer />

    </div>
  );
}
