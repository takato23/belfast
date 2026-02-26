export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  isNew?: boolean;
  description?: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Remera The Doors - Vintage',
    price: 25000,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1974&auto=format&fit=crop',
    category: 'Remeras',
    isNew: true,
    description: 'Remera 100% algodón peinado con estampa vintage de The Doors. Corte clásico, ideal para el uso diario con mucha actitud.'
  },
  {
    id: '2',
    name: 'Remera Sumo - After Chabon',
    price: 25000,
    image: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?q=80&w=2069&auto=format&fit=crop',
    category: 'Remeras',
    description: 'Homenaje a uno de los discos más icónicos del rock nacional. Estampa en serigrafía de alta durabilidad.'
  },
  {
    id: '3',
    name: 'Bermuda Rústica Black',
    price: 32000,
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=2070&auto=format&fit=crop',
    category: 'Bermudas',
    description: 'Bermuda de rústico de algodón, súper cómoda. Cintura elástica con cordón ajustable y bolsillos laterales.'
  },
  {
    id: '4',
    name: 'Remera Led Zeppelin - Tour 77',
    price: 26000,
    image: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=2070&auto=format&fit=crop',
    category: 'Remeras',
    isNew: true,
    description: 'Reviví el legendario tour del 77 con esta remera de corte oversize. Algodón premium.'
  },
  {
    id: '5',
    name: 'Remera Joey Ramone',
    price: 25000,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2080&auto=format&fit=crop',
    category: 'Remeras',
    description: 'Gabba Gabba Hey! Remera clásica con la silueta inconfundible de Joey. Un must para cualquier fan del punk.'
  },
  {
    id: '6',
    name: 'Anteojos Retro Grunge',
    price: 18000,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=2080&auto=format&fit=crop',
    category: 'Accesorios',
    description: 'Lentes de sol estilo retro noventoso. Protección UV400 y marco de acetato resistente.'
  },
];

export interface Look {
  id: string;
  image: string;
  title: string;
  productIds: string[];
}

export const looks: Look[] = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1499939667766-4afceb292d05?q=80&w=2073&auto=format&fit=crop',
    title: 'URBAN GRUNGE',
    productIds: ['2', '3', '6'] // Sumo, Bermuda, Anteojos
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1618517047829-62a1eb02b115?q=80&w=1974&auto=format&fit=crop',
    title: 'SKATE & DESTROY',
    productIds: ['1', '6'] // The Doors, Anteojos
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1974&auto=format&fit=crop',
    title: 'NIGHT CRAWLER',
    productIds: ['4', '3'] // Led Zeppelin, Bermuda
  }
];

export interface Stamp {
  id: string;
  name: string;
  image: string;
  type: 'light' | 'dark' | 'both';
}

export const initialStamps: Stamp[] = [
  {
    id: '1',
    name: 'The Doors Logo',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/The_Doors_logo.svg/1024px-The_Doors_logo.svg.png',
    type: 'both'
  },
  {
    id: '2',
    name: 'Led Zeppelin',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Led_Zeppelin_logo.svg/1024px-Led_Zeppelin_logo.svg.png',
    type: 'both'
  },
  {
    id: '3',
    name: 'Nirvana',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Nirvana_logo.svg/1024px-Nirvana_logo.svg.png',
    type: 'both'
  },
  {
    id: '4',
    name: 'Ramones',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Ramones_logo.svg/1024px-Ramones_logo.svg.png',
    type: 'both'
  }
];

export interface SiteConfig {
  brand: { name: string; subtitle: string; };
  hero: { badge: string; title1: string; title2: string; subtitle: string; button: string; image: string; marquee: string; };
  about: { badge: string; title1: string; title2: string; desc1: string; desc2: string; button: string; image: string; };
  footer: { desc: string; };
}

export const initialSiteConfig: SiteConfig = {
  brand: { name: 'BELFAST', subtitle: 'GRAPHIC CO.' },
  hero: {
    badge: 'NUEVA COLECCIÓN',
    title1: 'ROCK YOUR',
    title2: 'EVERYDAY',
    subtitle: 'Remeras gráficas, bandas legendarias y cultura urbana. Vestite con actitud.',
    button: 'VER CATÁLOGO',
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=2070&auto=format&fit=crop',
    marquee: 'THE DOORS // SUMO // LED ZEPPELIN // JOEY RAMONE // NUEVOS INGRESOS // '
  },
  about: {
    badge: 'NUESTRA HISTORIA',
    title1: 'MÚSICA,',
    title2: 'CULTURA Y DISEÑO',
    desc1: 'BELFAST GRAPHIC CO. nació con la idea de llevar la música y la cultura alternativa a prendas de uso diario.',
    desc2: 'Diseñamos remeras gráficas con estampas de bandas legendarias como The Doors, Sumo, Led Zeppelin y Joey Ramone. Creemos en la identidad visual fuerte, en el algodón de calidad y en cortes clásicos pensados para la calle.',
    button: 'CONOCÉ MÁS',
    image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=2069&auto=format&fit=crop'
  },
  footer: {
    desc: 'Remeras gráficas, bandas legendarias y cultura urbana.'
  }
};
