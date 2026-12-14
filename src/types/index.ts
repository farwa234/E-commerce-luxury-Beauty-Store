export type ProductCategory =
  | 'Beauty'
  | 'Skincare'
  | 'Fragrance'
  | 'Bags'
  | 'Sunglasses'
  | 'Jewellery';

export type ProductBadge = 'New' | 'Best Seller' | 'Trending' | 'Sale';

export type SkinTypeTag = 'Hydrating' | 'Calming' | 'Radiance' | 'All Skin Types';

export type ScentFamily = 'Amber & Oud' | 'Floral' | 'Woody' | 'Fresh';

export interface FragranceNotes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  badge?: ProductBadge;
  image: string;
  imagePosition?: string;
  rating: number;
  reviewsCount: number;
  description: string;
  volumes: string[];
  defaultVolume: string;
  ingredients: string[];
  skinType?: SkinTypeTag;
  scentFamily?: ScentFamily;
  fragranceNotes?: FragranceNotes;
  featured?: boolean;
  isNew?: boolean;
}

export interface CartItem {
  productId: string;
  product: Product;
  volume: string;
  quantity: number;
  unitPrice: number;
}

export type PaymentMethod = 'COD' | 'Bank Transfer';

export interface CustomerDetails {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  landmark?: string;
  orderNotes?: string;
}

export interface OrderDetails {
  orderId: string;
  createdAt: string;
  customer: CustomerDetails;
  paymentMethod: PaymentMethod;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  emailDispatched: boolean;
  emailMode: 'live' | 'simulated';
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export interface FilterState {
  search: string;
  category: ProductCategory | 'All';
  badge: ProductBadge | 'All';
  maxPrice: number;
  sortBy: SortOption;
}

export interface ToastMessage {
  id: string;
  title: string;
  subtitle?: string;
  type: 'cart' | 'wishlist' | 'info' | 'error';
}
