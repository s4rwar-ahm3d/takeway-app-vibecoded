'use client';

import { createContext, useContext, useReducer, ReactNode } from 'react';
import { CartItem, MenuItem, PromoCode } from '../types';
import { validatePromoCode, calculateDiscount } from '../data/promoCodes';

export const DELIVERY_FEE = 2.99;

interface CartState {
  items: CartItem[];
  isCartOpen: boolean;
  isOrderPlaced: boolean;
  orderNumber: string;
  promoInput: string;
  appliedPromo: PromoCode | null;
  promoError: string;
}

type CartAction =
  | { type: 'ADD_ITEM';       payload: MenuItem }
  | { type: 'REMOVE_ITEM';    payload: string }
  | { type: 'UPDATE_QTY';     payload: { id: string; qty: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'OPEN_CART' }
  | { type: 'CLOSE_CART' }
  | { type: 'PLACE_ORDER' }
  | { type: 'CLOSE_CONFIRM' }
  | { type: 'SET_PROMO_INPUT'; payload: string }
  | { type: 'APPLY_PROMO';    payload: { promo: PromoCode | null; error: string } }
  | { type: 'CLEAR_PROMO' };

function reducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find(i => i.id === action.payload.id);
      return {
        ...state,
        items: existing
          ? state.items.map(i =>
              i.id === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i
            )
          : [...state.items, { ...action.payload, quantity: 1 }],
      };
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter(i => i.id !== action.payload) };

    case 'UPDATE_QTY':
      if (action.payload.qty <= 0)
        return { ...state, items: state.items.filter(i => i.id !== action.payload.id) };
      return {
        ...state,
        items: state.items.map(i =>
          i.id === action.payload.id ? { ...i, quantity: action.payload.qty } : i
        ),
      };

    case 'CLEAR_CART':
      return { ...state, items: [] };

    case 'OPEN_CART':
      return { ...state, isCartOpen: true };

    case 'CLOSE_CART':
      return { ...state, isCartOpen: false };

    case 'PLACE_ORDER':
      return {
        ...state,
        items: [],
        isCartOpen: false,
        isOrderPlaced: true,
        orderNumber: `BC-${String(Date.now()).slice(-5)}`,
        appliedPromo: null,
        promoInput: '',
        promoError: '',
      };

    case 'CLOSE_CONFIRM':
      return { ...state, isOrderPlaced: false };

    case 'SET_PROMO_INPUT':
      return { ...state, promoInput: action.payload, promoError: '' };

    case 'APPLY_PROMO':
      return {
        ...state,
        appliedPromo: action.payload.promo,
        promoError: action.payload.error,
      };

    case 'CLEAR_PROMO':
      return { ...state, appliedPromo: null, promoInput: '', promoError: '' };

    default:
      return state;
  }
}

interface CartContextType {
  items: CartItem[];
  isCartOpen: boolean;
  isOrderPlaced: boolean;
  orderNumber: string;
  promoInput: string;
  appliedPromo: PromoCode | null;
  promoError: string;
  // Derived
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  totalItems: number;
  // Actions
  addItem: (item: MenuItem) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  openCart: () => void;
  closeCart: () => void;
  placeOrder: () => void;
  closeConfirm: () => void;
  setPromoInput: (val: string) => void;
  applyPromoCode: () => void;
  clearPromo: () => void;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    items: [],
    isCartOpen: false,
    isOrderPlaced: false,
    orderNumber: '',
    promoInput: '',
    appliedPromo: null,
    promoError: '',
  });

  const subtotal = state.items.reduce((s, i) => s + i.price * i.quantity, 0);
  const totalItems = state.items.reduce((s, i) => s + i.quantity, 0);

  const discount = state.appliedPromo
    ? calculateDiscount(state.appliedPromo, subtotal)
    : 0;

  const deliveryFee =
    state.items.length === 0
      ? 0
      : state.appliedPromo?.type === 'free_delivery'
      ? 0
      : DELIVERY_FEE;

  const total = Math.max(0, subtotal - discount + deliveryFee);

  const addItem    = (item: MenuItem) => dispatch({ type: 'ADD_ITEM', payload: item });
  const removeItem = (id: string)     => dispatch({ type: 'REMOVE_ITEM', payload: id });
  const updateQty  = (id: string, qty: number) =>
    dispatch({ type: 'UPDATE_QTY', payload: { id, qty } });
  const openCart  = () => dispatch({ type: 'OPEN_CART' });
  const closeCart = () => dispatch({ type: 'CLOSE_CART' });
  const placeOrder  = () => dispatch({ type: 'PLACE_ORDER' });
  const closeConfirm = () => dispatch({ type: 'CLOSE_CONFIRM' });
  const setPromoInput = (val: string) =>
    dispatch({ type: 'SET_PROMO_INPUT', payload: val });
  const clearPromo = () => dispatch({ type: 'CLEAR_PROMO' });

  const applyPromoCode = () => {
    const result = validatePromoCode(state.promoInput, subtotal);
    if (result.valid) {
      dispatch({ type: 'APPLY_PROMO', payload: { promo: result.promo, error: '' } });
    } else {
      dispatch({ type: 'APPLY_PROMO', payload: { promo: null, error: result.error } });
    }
  };

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        isCartOpen: state.isCartOpen,
        isOrderPlaced: state.isOrderPlaced,
        orderNumber: state.orderNumber,
        promoInput: state.promoInput,
        appliedPromo: state.appliedPromo,
        promoError: state.promoError,
        subtotal,
        discount,
        deliveryFee,
        total,
        totalItems,
        addItem,
        removeItem,
        updateQty,
        openCart,
        closeCart,
        placeOrder,
        closeConfirm,
        setPromoInput,
        applyPromoCode,
        clearPromo,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
