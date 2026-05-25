import { Product } from '@/domain/entities/Product';

export const PRODUCTS_DATA: Product[] = [
  // INFINIX
  {
    id: 'inf-hot-60i',
    name: 'Infinix Hot 60i',
    brand: 'Infinix',
    condition: 'Nuevo',
    imagePath: '/catalog/infinix/infinix hot 60i.png',
    specs: {
      rearCamera: '50 MP',
      frontCamera: '8 MP',
      processor: 'MediaTek Helio G81 Ultimate (8 núcleos)',
      display: 'Panel IPS LCD 6.7 pulgadas',
      battery: '5000 mAh - Carga de 45W'
    },
    slug: 'infinix-hot-60i'
  },
  {
    id: 'inf-hot-60pro-plus',
    name: 'Infinix Hot 60 Pro+',
    brand: 'Infinix',
    condition: 'Nuevo',
    imagePath: '/catalog/infinix/infinix hot 60promax.png',
    specs: {
      rearCamera: '50 MP OIS',
      frontCamera: '13 MP',
      processor: 'MediaTek Helio G200 6 nanometros',
      display: 'AMOLED Curva 3D de 6.7" 120Hz',
      battery: '5000 mAh - Carga rápida 45W'
    },
    slug: 'infinix-hot-60pro-plus'
  },
  {
    id: 'inf-hot-60pro',
    name: 'Infinix Hot 60 Pro',
    brand: 'Infinix',
    condition: 'Nuevo',
    imagePath: '/catalog/infinix/infinix hot 60pro.png',
    specs: {
      rearCamera: '50 MP',
      frontCamera: '13 MP',
      processor: 'MediaTek Helio G200 6 nanometros',
      display: 'AMOLED Curva 3D de 6.7" 120Hz',
      battery: '5000 mAh - Carga rápida 45W'
    },
    slug: 'infinix-hot-60pro'
  },
  {
    id: 'inf-note-edge',
    name: 'Infinix Note Edge',
    brand: 'Infinix',
    condition: 'Nuevo',
    imagePath: '/catalog/infinix/infinix note edge.png',
    specs: {
      rearCamera: '50 MP Triple',
      frontCamera: '13 MP',
      processor: 'MediaTek Dimensity 7100 8 nucleos',
      display: 'AMOLED Curva LTPS 3D 6.7" 144Hz',
      battery: '6500 mAh - Carga de 45W'
    },
    slug: 'infinix-note-edge'
  },
  {
    id: 'inf-smart-10',
    name: 'Infinix Smart 10',
    brand: 'Infinix',
    condition: 'Nuevo',
    imagePath: '/catalog/infinix/infinix smart 10.png',
    specs: {
      rearCamera: '8 MP Dual AI',
      frontCamera: '8 MP',
      processor: 'Chipset Unisoc T7250 8 núcleos',
      display: 'Pantalla IPS LCD 6.67" Pulgadas HD+',
      battery: '5000 mAh - Carga de 15W'
    },
    slug: 'infinix-smart-10'
  },

  // IPHONE NUEVO
  {
    id: 'iph-13-new',
    name: 'iPhone 13',
    brand: 'Apple',
    condition: 'Nuevo',
    imagePath: '/catalog/iphone nuevo/iphone 13.png',
    specs: {
      rearCamera: 'Dual 12 MP (Principal + Ultra Gran Angular)',
      frontCamera: 'TrueDepth 12 MP',
      processor: 'Chip A15 Bionic (6 núcleos)',
      display: 'Super Retina XDR OLED 6.1 pulgadas',
      battery: '3227 mAh - Carga rápida 20W'
    },
    slug: 'iphone-13-nuevo'
  },
  {
    id: 'iph-14-new',
    name: 'iPhone 14',
    brand: 'Apple',
    condition: 'Nuevo',
    imagePath: '/catalog/iphone nuevo/iphone 14.png',
    specs: {
      rearCamera: 'Dual 12 MP con Photonic Engine',
      frontCamera: 'TrueDepth 12 MP con autoenfoque',
      processor: 'Chip A15 Bionic (GPU de 6 núcleos)',
      display: 'Super Retina XDR OLED 6.1 pulgadas',
      battery: '3227 mAh - Carga rápida 20W'
    },
    slug: 'iphone-14-nuevo'
  },
  {
    id: 'iph-15-new',
    name: 'iPhone 15',
    brand: 'Apple',
    condition: 'Nuevo',
    imagePath: '/catalog/iphone nuevo/iphone 15.png',
    specs: {
      rearCamera: '48 MP + 12 MP (Ultra angular)',
      frontCamera: 'TrueDepth 12 MP con Dynamic Island',
      processor: 'Chip A16 Bionic (6 núcleos)',
      display: 'Super Retina XDR OLED 6.1" Dynamic Island',
      battery: '3349 mAh - Carga mediante USB-C'
    },
    slug: 'iphone-15-nuevo'
  },
  {
    id: 'iph-16-new',
    name: 'iPhone 16',
    brand: 'Apple',
    condition: 'Nuevo',
    imagePath: '/catalog/iphone nuevo/iphone 16.png',
    specs: {
      rearCamera: 'Fusión 48 MP + Ultra gran angular 12 MP',
      frontCamera: 'TrueDepth 12 MP con Dynamic Island',
      processor: 'Chip A18 (6 núcleos) con Control de Cámara',
      display: 'Super Retina XDR OLED 6.1 pulgadas',
      battery: '3561 mAh - Carga rápida de 30W'
    },
    slug: 'iphone-16-nuevo'
  },
  {
    id: 'iph-17-new',
    name: 'iPhone 17',
    brand: 'Apple',
    condition: 'Nuevo',
    imagePath: '/catalog/iphone nuevo/iphone 17.png',
    specs: {
      rearCamera: 'Fusión 48 MP + 48 MP Ultra gran angular',
      frontCamera: 'TrueDepth 24 MP con Dynamic Island',
      processor: 'Chip A19 (Próxima Generación)',
      display: 'Super Retina XDR OLED 6.3" ProMotion 120Hz',
      battery: '3650 mAh - Carga rápida de 30W'
    },
    slug: 'iphone-17-nuevo'
  },
  {
    id: 'iph-17pro-max-new',
    name: 'iPhone 17 Pro Max',
    brand: 'Apple',
    condition: 'Nuevo',
    imagePath: '/catalog/iphone nuevo/iphone 17pro max.png',
    specs: {
      rearCamera: 'Triple 48 MP (Fusión, Ultra gran angular, Teleobjetivo 5x)',
      frontCamera: 'TrueDepth 24 MP con Face ID bajo pantalla',
      processor: 'Chip A19 Pro (Potencia y Eficiencia)',
      display: 'Super Retina XDR OLED 6.9" ProMotion 120Hz',
      battery: '4850 mAh - Carga rápida de 45W'
    },
    slug: 'iphone-17-pro-max-nuevo'
  },
  {
    id: 'iph-17pro-new',
    name: 'iPhone 17 Pro',
    brand: 'Apple',
    condition: 'Nuevo',
    imagePath: '/catalog/iphone nuevo/iphone 17pro.png',
    specs: {
      rearCamera: 'Triple 48 MP con sensor avanzado LiDAR',
      frontCamera: 'TrueDepth 24 MP con Dynamic Island',
      processor: 'Chip A19 Pro (3nm)',
      display: 'Super Retina XDR OLED 6.3" ProMotion 120Hz',
      battery: '3800 mAh - Carga rápida de 35W'
    },
    slug: 'iphone-17-pro-nuevo'
  },

  // IPHONE SEMINUEVO
  {
    id: 'iph-13-pm-semi',
    name: 'iPhone 13 Pro Max',
    brand: 'Apple',
    condition: 'Seminuevo',
    imagePath: '/catalog/iphone seminuevo/iphone 13 pro max seminuevo.png',
    specs: {
      rearCamera: 'Triple 12 MP (Gran angular, Ultra gran angular, Teleobjetivo 3x)',
      frontCamera: 'TrueDepth 12 MP',
      processor: 'Chip A15 Bionic (GPU de 5 núcleos)',
      display: 'Super Retina XDR OLED 6.7" ProMotion 120Hz',
      battery: '4352 mAh - Batería Excelente Estado'
    },
    slug: 'iphone-13-pro-max-seminuevo'
  },
  {
    id: 'iph-13-semi',
    name: 'iPhone 13',
    brand: 'Apple',
    condition: 'Seminuevo',
    imagePath: '/catalog/iphone seminuevo/iphone 13 seminuevo.png',
    specs: {
      rearCamera: 'Dual 12 MP con Estabilización por Desplazamiento',
      frontCamera: 'TrueDepth 12 MP',
      processor: 'Chip A15 Bionic (6 núcleos)',
      display: 'Super Retina XDR OLED 6.1 pulgadas',
      battery: '3227 mAh - Rendimiento Óptimo'
    },
    slug: 'iphone-13-seminuevo'
  },
  {
    id: 'iph-13p-semi',
    name: 'iPhone 13 Pro',
    brand: 'Apple',
    condition: 'Seminuevo',
    imagePath: '/catalog/iphone seminuevo/iphone 13pro seminuevo.png',
    specs: {
      rearCamera: 'Triple 12 MP con Escáner LiDAR',
      frontCamera: 'TrueDepth 12 MP',
      processor: 'Chip A15 Bionic con GPU de 5 núcleos',
      display: 'Super Retina XDR OLED 6.1" ProMotion 120Hz',
      battery: '3095 mAh - Estado Físico y Funcional 10/10'
    },
    slug: 'iphone-13-pro-seminuevo'
  },
  {
    id: 'iph-14-semi',
    name: 'iPhone 14',
    brand: 'Apple',
    condition: 'Seminuevo',
    imagePath: '/catalog/iphone seminuevo/iphone 14 seminuevo.png',
    specs: {
      rearCamera: 'Dual 12 MP con Modo Acción y Cine',
      frontCamera: 'TrueDepth 12 MP con autofoco',
      processor: 'Chip A15 Bionic (GPU de 5 núcleos)',
      display: 'Super Retina XDR OLED 6.1 pulgadas',
      battery: '3279 mAh - Garantía de Batería'
    },
    slug: 'iphone-14-seminuevo'
  },
  {
    id: 'iph-14-pm-semi',
    name: 'iPhone 14 Pro Max',
    brand: 'Apple',
    condition: 'Seminuevo',
    imagePath: '/catalog/iphone seminuevo/iphone 14pro max seminuevo.png',
    specs: {
      rearCamera: 'Triple 48 MP + 12 MP + 12 MP con zoom óptico 3x',
      frontCamera: 'TrueDepth 12 MP con Dynamic Island',
      processor: 'Chip A16 Bionic (4nm)',
      display: 'Super Retina XDR OLED 6.7" Dynamic Island 120Hz',
      battery: '4323 mAh - Batería y Pantalla Certificadas'
    },
    slug: 'iphone-14-pro-max-seminuevo'
  },
  {
    id: 'iph-14p-semi',
    name: 'iPhone 14 Pro',
    brand: 'Apple',
    condition: 'Seminuevo',
    imagePath: '/catalog/iphone seminuevo/iphone 14pro seminuevo.png',
    specs: {
      rearCamera: 'Triple 48 MP (Principal) + Teleobjetivo 3x',
      frontCamera: 'TrueDepth 12 MP con Dynamic Island',
      processor: 'Chip A16 Bionic (6 núcleos)',
      display: 'Super Retina XDR OLED 6.1" Pantalla siempre activa',
      battery: '3200 mAh - Impecable estado'
    },
    slug: 'iphone-14-pro-seminuevo'
  },
  {
    id: 'iph-15p-semi',
    name: 'iPhone 15 Pro',
    brand: 'Apple',
    condition: 'Seminuevo',
    imagePath: '/catalog/iphone seminuevo/iphone 15 pro seminuevo.png',
    specs: {
      rearCamera: '48 MP (Principal) + Ultra gran angular + Teleobjetivo 3x',
      frontCamera: 'TrueDepth 12 MP',
      processor: 'Chip A17 Pro (6 núcleos - GPU de 6 núcleos)',
      display: 'Super Retina XDR OLED 6.1" ProMotion 120Hz',
      battery: '3274 mAh - Carga rápida de 20W'
    },
    slug: 'iphone-15-pro-seminuevo'
  },
  {
    id: 'iph-15-semi',
    name: 'iPhone 15',
    brand: 'Apple',
    condition: 'Seminuevo',
    imagePath: '/catalog/iphone seminuevo/iphone 15 seminuevo.png',
    specs: {
      rearCamera: '48 MP (Fusión) + 12 MP Ultra gran angular',
      frontCamera: 'TrueDepth 12 MP con Dynamic Island',
      processor: 'Chip A16 Bionic (6 núcleos)',
      display: 'Super Retina XDR OLED 6.1" con Dynamic Island',
      battery: '3349 mAh - Carga USB-C'
    },
    slug: 'iphone-15-seminuevo'
  },
  {
    id: 'iph-15-pm-semi',
    name: 'iPhone 15 Pro Max',
    brand: 'Apple',
    condition: 'Seminuevo',
    imagePath: '/catalog/iphone seminuevo/iphone 15promaxseminuevo.png',
    specs: {
      rearCamera: '48 MP Triple + Zoom Óptico de 5x',
      frontCamera: 'TrueDepth 12 MP con FaceID',
      processor: 'Chip A17 Pro en Titanio Aeroespacial',
      display: 'Super Retina XDR OLED 6.7 pulgadas 120Hz',
      battery: '4441 mAh - Gran Autonomía'
    },
    slug: 'iphone-15-pro-max-seminuevo'
  },
  {
    id: 'iph-16-semi',
    name: 'iPhone 16',
    brand: 'Apple',
    condition: 'Seminuevo',
    imagePath: '/catalog/iphone seminuevo/iphone 16 seminuevo.png',
    specs: {
      rearCamera: 'Fusión 48 MP + Ultra angular de 12 MP',
      frontCamera: 'TrueDepth 12 MP con Dynamic Island',
      processor: 'Chip A18 con Botón de Acción y Control de Cámara',
      display: 'Super Retina XDR OLED 6.1" OLED HDR10',
      battery: '3561 mAh - Carga de 30W'
    },
    slug: 'iphone-16-seminuevo'
  },
  {
    id: 'iph-16p-semi',
    name: 'iPhone 16 Pro',
    brand: 'Apple',
    condition: 'Seminuevo',
    imagePath: '/catalog/iphone seminuevo/iphone 16pro seminuevo.png',
    specs: {
      rearCamera: 'Triple 48 MP + 48 MP Ultra Gran Angular + Teleobjetivo 5x',
      frontCamera: 'TrueDepth 12 MP',
      processor: 'Chip A18 Pro (3nm de Segunda Generación)',
      display: 'Super Retina XDR OLED 6.3" ProMotion 120Hz',
      battery: '3582 mAh - Carga de 35W'
    },
    slug: 'iphone-16-pro-seminuevo'
  },
  {
    id: 'iph-16-pm-semi',
    name: 'iPhone 16 Pro Max',
    brand: 'Apple',
    condition: 'Seminuevo',
    imagePath: '/catalog/iphone seminuevo/iphone 16promax seminuevo.png',
    specs: {
      rearCamera: 'Triple 48 MP Fusión + 48 MP Ultra gran angular + 12 MP 5x Zoom',
      frontCamera: 'TrueDepth 12 MP con Control de Cámara',
      processor: 'Chip A18 Pro en titanio pulido',
      display: 'Super Retina XDR OLED 6.9" ProMotion 120Hz',
      battery: '4685 mAh - Batería de Larga Duración'
    },
    slug: 'iphone-16-pro-max-seminuevo'
  },

  // OPPO
  {
    id: 'oppo-a5x',
    name: 'Oppo A5x',
    brand: 'Oppo',
    condition: 'Nuevo',
    imagePath: '/catalog/oppo/Oppo a5x.png',
    specs: {
      rearCamera: '13 MP + 2 MP (Sensor de profundidad)',
      frontCamera: '8 MP con Belleza AI',
      processor: 'MediaTek Helio P35 (8 núcleos a 2.3 GHz)',
      display: 'Panel IPS LCD 6.2 pulgadas HD+',
      battery: '4230 mAh - Excelente eficiencia de batería'
    },
    slug: 'oppo-a5x'
  },

  // REALME
  {
    id: 'realme-note-70',
    name: 'Realme Note 70',
    brand: 'Realme',
    condition: 'Nuevo',
    imagePath: '/catalog/realme/Realme note 70.png',
    specs: {
      rearCamera: '50 MP con Inteligencia Artificial',
      frontCamera: '8 MP',
      processor: 'UNISOC T612 Octa-core',
      display: 'Pantalla IPS LCD 6.74" 90Hz fluida',
      battery: '5000 mAh - Carga rápida SUPERVOOC'
    },
    slug: 'realme-note-70'
  },

  // REDMI
  {
    id: 'red-15',
    name: 'Redmi 15',
    brand: 'Redmi',
    condition: 'Nuevo',
    imagePath: '/catalog/redmi/Redmi 15.png',
    specs: {
      rearCamera: '50 MP Principal + Lente Auxiliar',
      frontCamera: '13 MP',
      processor: 'MediaTek Helio G91-Ultra',
      display: 'Pantalla IPS LCD 6.79" FHD+ 90Hz',
      battery: '5030 mAh - Carga rápida de 33W'
    },
    slug: 'redmi-15'
  },
  {
    id: 'red-15c',
    name: 'Redmi 15C',
    brand: 'Redmi',
    condition: 'Nuevo',
    imagePath: '/catalog/redmi/redmi 15 c.png',
    specs: {
      rearCamera: '50 MP Inteligencia Artificial',
      frontCamera: '8 MP',
      processor: 'MediaTek Helio G85 (8 núcleos)',
      display: 'IPS LCD 6.74 pulgadas HD+ 90Hz',
      battery: '5000 mAh - Carga de 18W'
    },
    slug: 'redmi-15c'
  },
  {
    id: 'red-a7-pro',
    name: 'Redmi A7 Pro',
    brand: 'Redmi',
    condition: 'Nuevo',
    imagePath: '/catalog/redmi/redmi a7 pro.png',
    specs: {
      rearCamera: '50 MP Dual AI',
      frontCamera: '8 MP',
      processor: 'MediaTek Helio G88 Octa-core',
      display: 'IPS LCD 6.8 pulgadas FHD+',
      battery: '5000 mAh - Carga de 18W'
    },
    slug: 'redmi-a7-pro'
  },
  {
    id: 'red-note-15-pro',
    name: 'Redmi Note 15 Pro',
    brand: 'Redmi',
    condition: 'Nuevo',
    imagePath: '/catalog/redmi/redmi note 15 pro.png',
    specs: {
      rearCamera: '200 MP con OIS (Estabilización Óptica)',
      frontCamera: '32 MP',
      processor: 'MediaTek Dimensity 7200-Ultra (4nm)',
      display: 'AMOLED CrystalRes 1.5K 6.67" 120Hz',
      battery: '5100 mAh - Carga HyperCharge de 67W'
    },
    slug: 'redmi-note-15-pro'
  },
  {
    id: 'red-note-15',
    name: 'Redmi Note 15',
    brand: 'Redmi',
    condition: 'Nuevo',
    imagePath: '/catalog/redmi/redmi note 15.png',
    specs: {
      rearCamera: '108 MP Principal + 8 MP Ultra Angular + 2 MP Macro',
      frontCamera: '16 MP',
      processor: 'Snapdragon 685 (6nm)',
      display: 'AMOLED 6.67" FHD+ 120Hz 1800 nits',
      battery: '5000 mAh - Carga rápida de 33W'
    },
    slug: 'redmi-note-15'
  },

  // SAMSUNG
  {
    id: 'sam-a07',
    name: 'Samsung Galaxy A07',
    brand: 'Samsung',
    condition: 'Nuevo',
    imagePath: '/catalog/samsung/samsung a07.png',
    specs: {
      rearCamera: '50 MP Dual',
      frontCamera: '8 MP',
      processor: 'MediaTek Helio Octa-core',
      display: 'PLS LCD 6.6 pulgadas HD+ 90Hz',
      battery: '5000 mAh - Carga rápida de 15W'
    },
    slug: 'samsung-a07'
  },
  {
    id: 'sam-a17',
    name: 'Samsung Galaxy A17',
    brand: 'Samsung',
    condition: 'Nuevo',
    imagePath: '/catalog/samsung/samsung a17.png',
    specs: {
      rearCamera: '50 MP Principal + Ultra Angular + Macro',
      frontCamera: '13 MP',
      processor: 'Exynos 1330 5G',
      display: 'Super AMOLED 6.5 pulgadas FHD+ 90Hz',
      battery: '5000 mAh - Carga rápida de 25W'
    },
    slug: 'samsung-a17'
  },
  {
    id: 'sam-a36',
    name: 'Samsung Galaxy A36',
    brand: 'Samsung',
    condition: 'Nuevo',
    imagePath: '/catalog/samsung/samsung a36.png',
    specs: {
      rearCamera: '50 MP Triple con OIS',
      frontCamera: '13 MP',
      processor: 'Qualcomm Snapdragon 6 Gen 1',
      display: 'Super AMOLED 6.6" FHD+ 120Hz Infinity-O',
      battery: '5000 mAh - Carga rápida de 25W'
    },
    slug: 'samsung-a36'
  },
  {
    id: 'sam-a57',
    name: 'Samsung Galaxy A57',
    brand: 'Samsung',
    condition: 'Nuevo',
    imagePath: '/catalog/samsung/samsung a57.png',
    specs: {
      rearCamera: '50 MP con OIS avanzado + Ultra Angular + Macro',
      frontCamera: '32 MP',
      processor: 'Exynos 1480 (4nm)',
      display: 'Super AMOLED 6.4 pulgadas FHD+ 120Hz',
      battery: '5000 mAh - Carga rápida de 25W'
    },
    slug: 'samsung-a57'
  },
  {
    id: 'sam-s25-ultra',
    name: 'Samsung Galaxy S25 Ultra',
    brand: 'Samsung',
    condition: 'Nuevo',
    imagePath: '/catalog/samsung/samsung s25 ultra.png',
    specs: {
      rearCamera: '200 MP Principal',
      frontCamera: '12 MP',
      processor: 'Qualcomm Snapdragon 8 Elite "for Galaxy" (Adreno 830)',
      display: 'Dynamic LTPO AMOLED 2X 6.9 pulgadas',
      battery: '5000 mAh - Carga rápida de 45W'
    },
    slug: 'samsung-s25-ultra'
  },

  // TECNO
  {
    id: 'tec-pova-curve-2',
    name: 'Tecno Pova Curve 2',
    brand: 'Tecno',
    condition: 'Nuevo',
    imagePath: '/catalog/tecno/Tecno Pova Curve 2.png',
    specs: {
      rearCamera: '50 MP',
      frontCamera: '13 MP',
      processor: 'MediaTek Dimensity 7100 (Conectividad 5G)',
      display: 'Pantalla AMOLED Curva 6.78 pulgadas',
      battery: '8000 mAh - Carga de 45W'
    },
    slug: 'tecno-pova-curve-2'
  },
  {
    id: 'tec-spark-50',
    name: 'Tecno Spark 50',
    brand: 'Tecno',
    condition: 'Nuevo',
    imagePath: '/catalog/tecno/Tecno Spark 50.png',
    specs: {
      rearCamera: '50 MP Principal AI',
      frontCamera: '8 MP con Flash',
      processor: 'MediaTek Helio G36 Octa-Core',
      display: 'Pantalla IPS LCD 6.6 pulgadas 90Hz',
      battery: '5000 mAh - Carga de 18W'
    },
    slug: 'tecno-spark-50'
  },
  {
    id: 'tec-spark-40',
    name: 'Tecno Spark 40',
    brand: 'Tecno',
    condition: 'Nuevo',
    imagePath: '/catalog/tecno/Tecno spark 40.png',
    specs: {
      rearCamera: '50 MP Principal',
      frontCamera: '8 MP',
      processor: 'MediaTek Helio G85 (8 núcleos)',
      display: 'IPS LCD 6.78" FHD+ 90Hz',
      battery: '5000 mAh - Carga de 18W'
    },
    slug: 'tecno-spark-40'
  },
  {
    id: 'tec-spark-go-2',
    name: 'Tecno Spark Go 2',
    brand: 'Tecno',
    condition: 'Nuevo',
    imagePath: '/catalog/tecno/Tecno spark go 2.png',
    specs: {
      rearCamera: '13 MP Dual AI',
      frontCamera: '5 MP con linterna frontal',
      processor: 'Unisoc T606 Octa-core',
      display: 'IPS LCD 6.56" HD+ 90Hz',
      battery: '5000 mAh - Carga de 10W'
    },
    slug: 'tecno-spark-go-2'
  },
  {
    id: 'tec-spark-go-3',
    name: 'Tecno Spark Go 3',
    brand: 'Tecno',
    condition: 'Nuevo',
    imagePath: '/catalog/tecno/Tecno spark go 3.png',
    specs: {
      rearCamera: '13 MP HDR con Inteligencia Artificial',
      frontCamera: '8 MP',
      processor: 'Unisoc Octa-Core',
      display: 'IPS LCD 6.6 pulgadas 90Hz',
      battery: '5000 mAh - Carga de 10W'
    },
    slug: 'tecno-spark-go-3'
  }
];
