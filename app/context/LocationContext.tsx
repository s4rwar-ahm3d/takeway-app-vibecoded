'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import { BranchLocation } from '../types';
import { locations } from '../data/locations';

interface LocationContextType {
  selected: BranchLocation | null;
  isModalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
  selectLocation: (loc: BranchLocation) => void;
}

const LocationContext = createContext<LocationContextType | null>(null);

export function LocationProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<BranchLocation | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  /* Restore last branch from localStorage; show picker if none */
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const stored = localStorage.getItem('bc_location');
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as BranchLocation;
        // Re-hydrate from source data to pick up any isOpen changes
        const fresh = locations.find(l => l.id === parsed.id) ?? parsed;
        setSelected(fresh);
      } catch {
        setIsModalOpen(true);
      }
    } else {
      // Auto-select the nearest open branch on first visit
      const nearest = locations.find(l => l.isOpen) ?? locations[0];
      setSelected(nearest);
    }
  }, []);

  const selectLocation = (loc: BranchLocation) => {
    setSelected(loc);
    setIsModalOpen(false);
    if (typeof window !== 'undefined')
      localStorage.setItem('bc_location', JSON.stringify(loc));
  };

  return (
    <LocationContext.Provider
      value={{
        selected,
        isModalOpen,
        openModal:  () => setIsModalOpen(true),
        closeModal: () => setIsModalOpen(false),
        selectLocation,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const ctx = useContext(LocationContext);
  if (!ctx) throw new Error('useLocation must be used within LocationProvider');
  return ctx;
}
