'use client';

import { createContext, useContext, ReactNode } from 'react';
import { MenuItem } from '../types';

/* Provides API-fetched menu items to any client component in the tree.
   Populated once by the server component (page.tsx) and passed down
   via MenuShell — no client-side re-fetching needed. */
const MenuContext = createContext<MenuItem[]>([]);

export function MenuProvider({
  items,
  children,
}: {
  items: MenuItem[];
  children: ReactNode;
}) {
  return <MenuContext.Provider value={items}>{children}</MenuContext.Provider>;
}

export function useMenu(): MenuItem[] {
  return useContext(MenuContext);
}
