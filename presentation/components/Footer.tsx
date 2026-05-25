"use client";

import React from 'react';
import { Smartphone, Instagram, Send, Heart, MapPin, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-neutral-200/50 dark:border-neutral-800/40 bg-neutral-50 dark:bg-neutral-950 text-neutral-600 dark:text-neutral-400 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-orange-500 to-red-600 text-white">
                <Smartphone className="w-4.5 h-4.5" />
              </div>
              <span className="text-xl font-black text-neutral-900 dark:text-white uppercase tracking-tight">
                Cel<span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">Red</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed max-w-sm">
              Tu catálogo virtual definitivo. Encuentra los mejores dispositivos móviles nuevos y seminuevos garantizados en Colombia con la mejor atención.
            </p>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-xs font-bold text-neutral-950 dark:text-white uppercase tracking-widest mb-4">Contacto Directo</h3>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-orange-500" />
                <span>+57 316 654 1275</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-orange-500" />
                <span>Colombia / Envios a todo el país</span>
              </li>
            </ul>
          </div>

          {/* Social Channels */}
          <div>
            <h3 className="text-xs font-bold text-neutral-950 dark:text-white uppercase tracking-widest mb-4">Síguenos en Redes</h3>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/CelredCo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:text-orange-500 hover:scale-105 active:scale-95 transition-all text-xs font-semibold cursor-pointer"
              >
                <Instagram className="w-4 h-4" />
                <span>@CelredCo</span>
              </a>
              <a
                href="https://tiktok.com/@Celred"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:text-red-500 hover:scale-105 active:scale-95 transition-all text-xs font-semibold cursor-pointer"
              >
                <span className="font-bold text-xs">𝞃</span>
                <span>@Celred</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-neutral-200/50 dark:border-neutral-800/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px]">
          <p>&copy; {new Date().getFullYear()} CelRed PRO. Todos los derechos reservados.</p>
          <p className="flex items-center gap-1">
            Diseñado con <Heart className="w-3 h-3 text-red-500 fill-red-500" /> para potenciar tus ventas de celulares.
          </p>
        </div>
      </div>
    </footer>
  );
};
