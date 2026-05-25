export interface ProductSpecs {
  rearCamera: string;
  frontCamera: string;
  processor: string;
  display: string;
  battery: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  condition: 'Nuevo' | 'Seminuevo';
  imagePath: string;
  specs: ProductSpecs;
  slug: string;
  price?: number;
}
