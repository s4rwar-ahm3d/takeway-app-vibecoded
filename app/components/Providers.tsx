'use client';

import { ReactNode } from 'react';
import { CartProvider }     from '../context/CartContext';
import { AuthProvider }     from '../context/AuthContext';
import { LocationProvider } from '../context/LocationContext';

/* Nest all three providers — order matters for dependency:
   Location → Auth → Cart (cart may eventually reference both) */
export default function Providers({ children }: { children: ReactNode }) {
  return (
    <LocationProvider>
      <AuthProvider>
        <CartProvider>
          {children}
        </CartProvider>
      </AuthProvider>
    </LocationProvider>
  );
}
