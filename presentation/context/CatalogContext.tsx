"use client";

import React, { createContext, useContext, useState, useEffect, useTransition } from 'react';
import { Product } from '@/domain/entities/Product';
import { ProductRepositoryImpl } from '@/data/repositories/ProductRepositoryImpl';
import { GetProducts, FilterCriteria } from '@/application/usecases/GetProducts';

interface CatalogContextType {
  products: Product[];
  filteredProducts: Product[];
  brands: string[];
  search: string;
  selectedBrand: string;
  selectedCondition: 'Nuevo' | 'Seminuevo' | 'all';
  viewMode: 'grid' | 'magazine';
  viewDensity: 'compact' | 'detailed';
  favorites: string[];
  selectedProduct: Product | null;
  isLoading: boolean;
  
  setSearch: (search: string) => void;
  setSelectedBrand: (brand: string) => void;
  setSelectedCondition: (condition: 'Nuevo' | 'Seminuevo' | 'all') => void;
  setViewMode: (mode: 'grid' | 'magazine') => void;
  setViewDensity: (density: 'compact' | 'detailed') => void;
  toggleFavorite: (productId: string) => void;
  setSelectedProduct: (product: Product | null) => void;
}

const CatalogContext = createContext<CatalogContextType | undefined>(undefined);

// Initialize Clean Architecture layers (Singletons or instances)
const productRepository = new ProductRepositoryImpl();
const getProductsUseCase = new GetProducts(productRepository);

export const CatalogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [brands, setBrands] = useState<string[]>([]);
  
  // Filters and state
  const [search, setSearch] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [selectedCondition, setSelectedCondition] = useState<'Nuevo' | 'Seminuevo' | 'all'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'magazine'>('grid');
  const [viewDensity, setViewDensityState] = useState<'compact' | 'detailed'>('detailed');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isPending, startTransition] = useTransition();

  const setViewDensity = (density: 'compact' | 'detailed') => {
    setViewDensityState(density);
    if (typeof window !== 'undefined') {
      localStorage.setItem('celred-catalog-density', density);
    }
  };

  // Load all products and brands on mount
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const allProducts = await productRepository.getProducts();
        const allBrands = await productRepository.getBrands();
        setProducts(allProducts);
        setFilteredProducts(allProducts);
        setBrands(allBrands);
        
        // Load favorites from local storage
        if (typeof window !== 'undefined') {
          const stored = localStorage.getItem('celred-catalog-favorites');
          if (stored) {
            setFavorites(JSON.parse(stored));
          }
          const storedDensity = localStorage.getItem('celred-catalog-density');
          if (storedDensity === 'compact' || storedDensity === 'detailed') {
            setViewDensityState(storedDensity);
          }
        }
      } catch (err) {
        console.error('Error loading catalog data:', err);
      } finally {
        setIsLoading(false);
      }
    };
    loadInitialData();
  }, []);

  // Filter products when search, brand or condition changes
  useEffect(() => {
    if (products.length === 0) return;

    startTransition(async () => {
      const criteria: FilterCriteria = {
        search,
        brand: selectedBrand,
        condition: selectedCondition,
      };
      const results = await getProductsUseCase.execute(criteria);
      setFilteredProducts(results);
    });
  }, [search, selectedBrand, selectedCondition, products]);

  // Toggle favorite status
  const toggleFavorite = (productId: string) => {
    setFavorites((prev) => {
      const next = prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      
      if (typeof window !== 'undefined') {
        localStorage.setItem('celred-catalog-favorites', JSON.stringify(next));
      }
      return next;
    });
  };

  return (
    <CatalogContext.Provider
      value={{
        products,
        filteredProducts: filteredProducts,
        brands,
        search,
        selectedBrand,
        selectedCondition,
        viewMode,
        viewDensity,
        favorites,
        selectedProduct,
        isLoading: isLoading || isPending,
        setSearch,
        setSelectedBrand,
        setSelectedCondition,
        setViewMode,
        setViewDensity,
        toggleFavorite,
        setSelectedProduct,
      }}
    >
      {children}
    </CatalogContext.Provider>
  );
};

export const useCatalog = () => {
  const context = useContext(CatalogContext);
  if (!context) {
    throw new Error('useCatalog must be used within a CatalogProvider');
  }
  return context;
};
