import { PromoCode } from '../types';

/*
  Promo codes — validated client-side for the demo.
  In a real app these would be server-validated on order submission.
*/
export const PROMO_CODES: PromoCode[] = [
  {
    code: 'WELCOME10',
    type: 'percent',
    value: 10,
    description: '10% off your order',
    minOrder: 0,
  },
  {
    code: 'FIRST20',
    type: 'percent',
    value: 20,
    description: '20% off — first order treat',
    minOrder: 15,
    maxDiscount: 8,
  },
  {
    code: 'SAVE5',
    type: 'fixed',
    value: 5,
    description: '£5 off orders over £20',
    minOrder: 20,
  },
  {
    code: 'FREEDELIVERY',
    type: 'free_delivery',
    value: 0,
    description: 'Free delivery on this order',
    minOrder: 0,
  },
  {
    code: 'BITES15',
    type: 'percent',
    value: 15,
    description: '15% off — loyalty reward',
    minOrder: 10,
  },
];

export function validatePromoCode(
  code: string,
  subtotal: number
): { valid: true; promo: PromoCode } | { valid: false; error: string } {
  const found = PROMO_CODES.find(p => p.code === code.toUpperCase().trim());

  if (!found) return { valid: false, error: `"${code}" is not a valid promo code` };

  if (found.minOrder && subtotal < found.minOrder) {
    return {
      valid: false,
      error: `Minimum order of £${found.minOrder.toFixed(2)} required for ${found.code}`,
    };
  }

  return { valid: true, promo: found };
}

export function calculateDiscount(promo: PromoCode, subtotal: number): number {
  if (promo.type === 'free_delivery') return 0; // handled separately
  if (promo.type === 'percent') {
    const raw = (subtotal * promo.value) / 100;
    return promo.maxDiscount ? Math.min(raw, promo.maxDiscount) : raw;
  }
  if (promo.type === 'fixed') {
    return Math.min(promo.value, subtotal);
  }
  return 0;
}
