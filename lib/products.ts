export interface Product {
  id: string
  name: string
  subtitle: string
  description: string
  priceInCents: number
  size: string
  category: 'fermentos' | 'encurtidos' | 'bebidas' | 'combos' | 'salsas'
  image: string
  isPopular?: boolean
  isNew?: boolean
  benefits?: string[]
}

export const PRODUCTS: Product[] = [
  // Bebidas Fermentadas
  {
    id: 'kombucha-jamaica',
    name: 'Kombucha de Jamaica',
    subtitle: 'Bebida probiotica',
    description: 'Kombucha artesanal fermentada con flor de jamaica organica. Refrescante y llena de probioticos.',
    priceInCents: 8500,
    size: '500ml',
    category: 'bebidas',
    image: '/images/kombucha.jpg',
    isPopular: true,
    benefits: ['Probioticos', 'Antioxidantes', 'Sin azucar refinada'],
  },
  {
    id: 'tepache-tradicional',
    name: 'Tepache Tradicional',
    subtitle: 'Bebida ancestral mexicana',
    description: 'Tepache de pina fermentado con piloncillo y canela. Receta de la abuela.',
    priceInCents: 6500,
    size: '750ml',
    category: 'bebidas',
    image: '/images/tepache.jpg',
    isPopular: true,
    benefits: ['Digestivo natural', 'Enzimas vivas', 'Tradicion mexicana'],
  },
  {
    id: 'kefir-agua',
    name: 'Kefir de Agua',
    subtitle: 'Refresco probiotico',
    description: 'Kefir de agua con frutas de temporada. Burbujeante y delicioso.',
    priceInCents: 7500,
    size: '500ml',
    category: 'bebidas',
    image: '/images/kefir.jpg',
    isNew: true,
    benefits: ['Probioticos', 'Bajo en azucar', 'Refrescante'],
  },
  // Fermentos
  {
    id: 'kimchi-mexicano',
    name: 'Kimchi Mexicano',
    subtitle: 'Fusion korea-mexico',
    description: 'Kimchi con chile guajillo y especias mexicanas. Picante y fermentado a la perfeccion.',
    priceInCents: 12000,
    size: '450g',
    category: 'fermentos',
    image: '/images/kimchi.jpg',
    isPopular: true,
    benefits: ['Probioticos', 'Vitaminas', 'Picante natural'],
  },
  {
    id: 'chucrut-morado',
    name: 'Chucrut Morado',
    subtitle: 'Col fermentada artesanal',
    description: 'Col morada fermentada con laurel y pimienta. Rico en probioticos y vitamina C.',
    priceInCents: 9500,
    size: '400g',
    category: 'fermentos',
    image: '/images/chucrut.jpg',
    benefits: ['Probioticos', 'Vitamina C', 'Fibra natural'],
  },
  {
    id: 'miso-artesanal',
    name: 'Miso Artesanal',
    subtitle: 'Pasta fermentada',
    description: 'Miso de soya organica fermentado durante 6 meses. Umami profundo.',
    priceInCents: 15000,
    size: '300g',
    category: 'fermentos',
    image: '/images/miso.jpg',
    isNew: true,
    benefits: ['Proteina vegetal', 'Aminoacidos', 'Fermentacion larga'],
  },
  // Encurtidos
  {
    id: 'chiles-encurtidos',
    name: 'Chiles en Escabeche',
    subtitle: 'Receta tradicional',
    description: 'Mix de jalapenos, serranos y güeros en escabeche con zanahorias y cebollas.',
    priceInCents: 8000,
    size: '500g',
    category: 'encurtidos',
    image: '/images/chiles-encurtidos.jpg',
    isPopular: true,
    benefits: ['Fermentacion natural', 'Sin conservadores', 'Picante medio'],
  },
  {
    id: 'verduras-escabeche',
    name: 'Verduras en Escabeche',
    subtitle: 'Mix de temporada',
    description: 'Coliflor, zanahorias, cebollas y chiles en escabeche casero.',
    priceInCents: 7500,
    size: '450g',
    category: 'encurtidos',
    image: '/images/verduras-encurtidas.jpg',
    benefits: ['Crujientes', 'Fermentados', 'Multicolor'],
  },
  {
    id: 'vinagre-madre',
    name: 'Vinagre con Madre',
    subtitle: 'Vinagre vivo',
    description: 'Vinagre de manzana artesanal con madre viva. Crudo y sin filtrar.',
    priceInCents: 11000,
    size: '500ml',
    category: 'encurtidos',
    image: '/images/vinagre.jpg',
    benefits: ['Enzimas vivas', 'Crudo', 'Multiples usos'],
  },
  // Salsas
  {
    id: 'salsa-habanero',
    name: 'Salsa de Habanero',
    subtitle: 'Fermentada picante',
    description: 'Salsa de habanero fermentada naturalmente. Sabor profundo y picor intenso.',
    priceInCents: 9000,
    size: '200ml',
    category: 'salsas',
    image: '/images/salsa-fermentada.jpg',
    isPopular: true,
    benefits: ['Fermentada', 'Extra picante', 'Sabor complejo'],
  },
  {
    id: 'salsa-verde',
    name: 'Salsa Verde Fermentada',
    subtitle: 'Tomatillo y serrano',
    description: 'Salsa verde de tomatillo con chile serrano, fermentada por 3 semanas.',
    priceInCents: 8500,
    size: '250ml',
    category: 'salsas',
    image: '/images/salsa-fermentada.jpg',
    isNew: true,
    benefits: ['Probioticos', 'Picor medio', 'Versatil'],
  },
  // Combos
  {
    id: 'combo-iniciacion',
    name: 'Combo Iniciacion',
    subtitle: 'Perfecto para empezar',
    description: 'Kombucha + Chucrut + Chiles encurtidos. Ideal para conocer los fermentos.',
    priceInCents: 22000,
    size: '3 productos',
    category: 'combos',
    image: '/images/combo-fermentos.jpg',
    isPopular: true,
    benefits: ['Ahorro 15%', '3 productos', 'Variedad'],
  },
  {
    id: 'combo-familiar',
    name: 'Combo Familiar',
    subtitle: 'Para toda la familia',
    description: 'Tepache + Kombucha + Kimchi + Verduras escabeche + Salsa. Todo lo necesario.',
    priceInCents: 42000,
    size: '5 productos',
    category: 'combos',
    image: '/images/combo-fermentos.jpg',
    benefits: ['Ahorro 20%', '5 productos', 'Completo'],
  },
  {
    id: 'combo-experto',
    name: 'Combo Experto',
    subtitle: 'Para los conocedores',
    description: 'Miso + Kimchi + Kefir + Vinagre madre + 2 Salsas. Seleccion premium.',
    priceInCents: 55000,
    size: '6 productos',
    category: 'combos',
    image: '/images/combo-fermentos.jpg',
    isNew: true,
    benefits: ['Ahorro 25%', 'Premium', 'Exclusivo'],
  },
]

export const CATEGORIES = [
  { id: 'all', name: 'Todo', icon: '🌿' },
  { id: 'bebidas', name: 'Bebidas', icon: '🍵' },
  { id: 'fermentos', name: 'Fermentos', icon: '🥬' },
  { id: 'encurtidos', name: 'Encurtidos', icon: '🌶️' },
  { id: 'salsas', name: 'Salsas', icon: '🫙' },
  { id: 'combos', name: 'Combos', icon: '📦' },
] as const

export function formatPrice(priceInCents: number): string {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
  }).format(priceInCents / 100)
}
