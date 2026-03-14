export type Category = 'All' | 'Burgers' | 'Pizza' | 'Sides' | 'Drinks' | 'Desserts';

export type ItemTag = 'vegan' | 'veggie' | 'spicy' | 'gluten-free' | 'new' | 'chef pick';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<Category, 'All'>;
  price: number;
  description: string;
  emoji: string;
  popular?: boolean;
  tags?: ItemTag[];
  calories?: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

// ── Auth ───────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatarInitials: string;
  addresses: SavedAddress[];
  favorites: string[];    // MenuItem IDs
  orderHistory: PastOrder[];
}

export interface SavedAddress {
  id: string;
  label: 'Home' | 'Work' | 'Other';
  line1: string;
  postcode: string;
  isDefault: boolean;
}

export interface PastOrder {
  id: string;
  items: { name: string; qty: number; price: number; emoji: string }[];
  subtotal: number;
  total: number;
  date: string;        // ISO string
  locationName: string;
  status: 'delivered' | 'on the way' | 'processing';
  promoApplied?: string;
}

// ── Locations ─────────────────────────────────────────────

export interface BranchLocation {
  id: string;
  name: string;
  address: string;
  postcode: string;
  phone: string;
  hours: string;
  distance: string;   // e.g. "0.8 mi"
  isOpen: boolean;
  waitTime: string;   // e.g. "20–30 min"
}

// ── Promos ────────────────────────────────────────────────

export type PromoType = 'percent' | 'fixed' | 'free_delivery';

export interface PromoCode {
  code: string;
  type: PromoType;
  value: number;       // percent (0–100) | fixed £ amount | 0 for free_delivery
  description: string;
  minOrder?: number;
  maxDiscount?: number;
}
