import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { ProductRepositoryImpl } from '@/data/repositories/ProductRepositoryImpl';
import { Smartphone, Send, ArrowLeft, Heart, Camera, Cpu, Tv, Battery } from 'lucide-react';
import { Header } from '@/presentation/components/Header';
import { Footer } from '@/presentation/components/Footer';

// Use Promise-based params for Next.js 16
interface PageProps {
  params: Promise<{ slug: string }>;
}

const productRepository = new ProductRepositoryImpl();

// 1. Dynamic SEO Metadata Generation
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await productRepository.getProductBySlug(slug);

  if (!product) {
    return {
      title: 'Producto No Encontrado | CelRed PRO',
    };
  }

  const titleText = `${product.name} (${product.condition}) - CelRed Colombia`;
  const descText = `Compra ${product.name} (${product.condition}) en Colombia. Características: Pantalla ${product.specs.display}, Procesador ${product.specs.processor}, Cámara ${product.specs.rearCamera}. Envios rápidos.`;

  return {
    title: titleText,
    description: descText,
    openGraph: {
      title: titleText,
      description: descText,
      images: [
        {
          url: product.imagePath,
          width: 800,
          height: 600,
          alt: product.name,
        },
      ],
      type: 'music.song', // Generic OG type or website
    },
    twitter: {
      card: 'summary_large_image',
      title: titleText,
      description: descText,
      images: [product.imagePath],
    },
  };
}

// 2. Pre-generate all static paths for fast loading and full SEO indexability (SSG)
export async function generateStaticParams() {
  const products = await productRepository.getProducts();
  return products.map((p) => ({
    slug: p.slug,
  }));
}

// 3. Dynamic Product detail landing page
export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await productRepository.getProductBySlug(slug);

  if (!product) {
    return (
      <div className="flex flex-col min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white">
        <Header />
        <main className="flex-grow flex flex-col items-center justify-center text-center py-20 px-4">
          <Smartphone className="w-12 h-12 text-neutral-400 mb-4" />
          <h1 className="text-xl font-bold">Producto No Encontrado</h1>
          <p className="text-sm text-neutral-500 mt-2 mb-6">El modelo que buscas no existe o ha sido modificado.</p>
          <Link
            href="/"
            className="px-5 py-2.5 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-bold transition-all hover:scale-105 active:scale-95"
          >
            Volver al Catálogo
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  // Generate WhatsApp link
  const whatsAppMessage = `Hola Celred, estoy interesado en el modelo *${product.name}* (${product.condition}) que vi en su página web individual: ${product.slug}`;
  const whatsAppUrl = `https://wa.me/573166541275?text=${encodeURIComponent(whatsAppMessage)}`;

  return (
    <div className="flex flex-col min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white transition-colors duration-300">
      
      {/* Client Header */}
      <Header />

      <main className="flex-grow max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        
        {/* Back Link Breadcrumb */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-neutral-500 hover:text-orange-500 transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Volver al catálogo completo
          </Link>
        </div>

        {/* Product Details Layout */}
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800/60 rounded-3xl overflow-hidden shadow-xl flex flex-col md:flex-row">
          
          {/* Left panel: Media Showcase */}
          <div className="md:w-1/2 bg-gradient-to-tr from-neutral-50 dark:from-neutral-950 to-neutral-100 dark:to-neutral-900/60 p-8 md:p-12 flex items-center justify-center relative overflow-hidden select-none border-b md:border-b-0 md:border-r border-neutral-200 dark:border-neutral-800">
            <div className="absolute w-64 h-64 rounded-full bg-orange-500/[0.04] blur-3xl" />
            <img
              src={product.imagePath}
              alt={product.name}
              className="relative max-h-[350px] object-contain drop-shadow-3xl hover:scale-103 transition-transform duration-500 ease-out"
            />
          </div>

          {/* Right panel: Information details */}
          <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[10px] font-black uppercase tracking-widest text-orange-500 dark:text-orange-400">
                  {product.brand}
                </span>
                <span className="text-neutral-300 dark:text-neutral-700">&bull;</span>
                <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider text-white ${
                  product.condition === 'Nuevo' ? 'bg-emerald-500' : 'bg-indigo-500'
                }`}>
                  {product.condition}
                </span>
              </div>
              
              <h1 className="text-3xl font-black text-neutral-900 dark:text-white leading-tight tracking-tight">
                {product.name}
              </h1>

              <div className="w-12 h-1 bg-gradient-to-r from-orange-500 to-red-600 rounded-full mt-4 mb-6" />

              <h2 className="text-xs font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest mb-4">Características</h2>
              
              <div className="grid grid-cols-1 gap-3">
                
                <div className="flex gap-4.5 items-start p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850">
                  <div className="p-2 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400">
                    <Camera className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-neutral-400 dark:text-neutral-500 uppercase tracking-widest leading-none">Cámaras</p>
                    <p className="text-xs font-bold text-neutral-800 dark:text-neutral-200 mt-1">Trasera: {product.specs.rearCamera} | Frontal: {product.specs.frontCamera}</p>
                  </div>
                </div>

                <div className="flex gap-4.5 items-start p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850">
                  <div className="p-2 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-neutral-400 dark:text-neutral-500 uppercase tracking-widest leading-none">Procesador</p>
                    <p className="text-xs font-bold text-neutral-800 dark:text-neutral-200 mt-1">{product.specs.processor}</p>
                  </div>
                </div>

                <div className="flex gap-4.5 items-start p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850">
                  <div className="p-2 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400">
                    <Tv className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-neutral-400 dark:text-neutral-500 uppercase tracking-widest leading-none">Pantalla</p>
                    <p className="text-xs font-bold text-neutral-800 dark:text-neutral-200 mt-1">{product.specs.display}</p>
                  </div>
                </div>

                <div className="flex gap-4.5 items-start p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850">
                  <div className="p-2 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400">
                    <Battery className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-neutral-400 dark:text-neutral-500 uppercase tracking-widest leading-none">Batería</p>
                    <p className="text-xs font-bold text-neutral-800 dark:text-neutral-200 mt-1">{product.specs.battery}</p>
                  </div>
                </div>

              </div>
            </div>

            <div className="mt-8">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4.5 rounded-2xl bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white text-sm font-black tracking-wide flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer"
              >
                <Send className="w-4 h-4 rotate-45 relative -top-[1px]" />
                Comprar por WhatsApp al Instante
              </a>
            </div>
          </div>

        </div>

      </main>

      <Footer />

    </div>
  );
}
