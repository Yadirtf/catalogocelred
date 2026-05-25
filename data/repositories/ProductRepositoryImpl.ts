import { Product } from '@/domain/entities/Product';
import { ProductRepository } from '@/domain/repositories/ProductRepository';
import { PRODUCTS_DATA } from '../datasources/products-data';

export class ProductRepositoryImpl implements ProductRepository {
  async getProducts(): Promise<Product[]> {
    // Simulate slight network latency to demonstrate smooth loading UI states if needed
    return PRODUCTS_DATA;
  }

  async getProductBySlug(slug: string): Promise<Product | null> {
    const product = PRODUCTS_DATA.find((p) => p.slug === slug);
    return product || null;
  }

  async getBrands(): Promise<string[]> {
    const brands = PRODUCTS_DATA.map((p) => p.brand);
    return Array.from(new Set(brands)).sort();
  }
}
