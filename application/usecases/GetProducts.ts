import { Product } from '@/domain/entities/Product';
import { ProductRepository } from '@/domain/repositories/ProductRepository';

export interface FilterCriteria {
  search?: string;
  brand?: string;
  condition?: 'Nuevo' | 'Seminuevo' | 'all';
}

export class GetProducts {
  constructor(private productRepository: ProductRepository) {}

  async execute(criteria?: FilterCriteria): Promise<Product[]> {
    const products = await this.productRepository.getProducts();
    if (!criteria) return products;

    return products.filter((product) => {
      // 1. Search Filter (matches name, brand, processor, or screen specs)
      if (criteria.search) {
        const query = criteria.search.toLowerCase().trim();
        if (query) {
          const matchesName = product.name.toLowerCase().includes(query);
          const matchesBrand = product.brand.toLowerCase().includes(query);
          const matchesProcessor = product.specs.processor.toLowerCase().includes(query);
          const matchesDisplay = product.specs.display.toLowerCase().includes(query);
          
          if (!matchesName && !matchesBrand && !matchesProcessor && !matchesDisplay) {
            return false;
          }
        }
      }

      // 2. Brand Filter
      if (criteria.brand && criteria.brand !== 'all') {
        if (product.brand.toLowerCase() !== criteria.brand.toLowerCase()) {
          return false;
        }
      }

      // 3. Condition Filter
      if (criteria.condition && criteria.condition !== 'all') {
        if (product.condition !== criteria.condition) {
          return false;
        }
      }

      return true;
    });
  }
}
