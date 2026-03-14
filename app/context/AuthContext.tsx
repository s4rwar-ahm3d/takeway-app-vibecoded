'use client';

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  ReactNode,
} from 'react';
import { User, PastOrder } from '../types';

/* ── Mock user for demo sign-in ───────────────────────────── */
const DEMO_USER: User = {
  id: 'usr-1',
  name: 'Alex Johnson',
  email: 'alex@demo.com',
  phone: '+44 7700 900123',
  avatarInitials: 'AJ',
  addresses: [
    { id: 'addr-1', label: 'Home', line1: '24 Columbia Road', postcode: 'E2 7QB', isDefault: true },
    { id: 'addr-2', label: 'Work', line1: '1 Canada Square', postcode: 'E14 5AB', isDefault: false },
  ],
  favorites: ['b1', 'p1', 'd3', 'de1'],
  orderHistory: [
    {
      id: 'ord-1001',
      items: [
        { name: 'Classic Smash Burger', qty: 2, price: 8.50, emoji: '🍔' },
        { name: 'Smash Fries',          qty: 1, price: 4.50, emoji: '🍟' },
        { name: 'Craft Cola',           qty: 2, price: 2.50, emoji: '🥤' },
      ],
      subtotal: 26.50,
      total: 27.50,
      date: '2025-03-10T19:32:00Z',
      locationName: 'Shoreditch',
      status: 'delivered',
    },
    {
      id: 'ord-1002',
      items: [
        { name: 'Nduja Pepperoni',   qty: 1, price: 12.00, emoji: '🍕' },
        { name: 'Wild Mushroom',     qty: 1, price: 11.00, emoji: '🍕' },
        { name: 'Pressed Lemonade',  qty: 2, price: 3.50,  emoji: '🍋' },
      ],
      subtotal: 29.00,
      total: 26.10,
      date: '2025-03-05T12:18:00Z',
      locationName: 'Soho',
      status: 'delivered',
      promoApplied: 'WELCOME10',
    },
  ],
};

/* ── State ───────────────────────────────────────────────── */

interface AuthState {
  user: User | null;
  isAuthOpen: boolean;
  isProfileOpen: boolean;
  authMode: 'signin' | 'signup';
  authError: string;
  isLoading: boolean;
}

type AuthAction =
  | { type: 'OPEN_AUTH';      payload: 'signin' | 'signup' }
  | { type: 'CLOSE_AUTH' }
  | { type: 'OPEN_PROFILE' }
  | { type: 'CLOSE_PROFILE' }
  | { type: 'SET_AUTH_MODE';  payload: 'signin' | 'signup' }
  | { type: 'SET_LOADING';    payload: boolean }
  | { type: 'SET_ERROR';      payload: string }
  | { type: 'SIGN_IN';        payload: User }
  | { type: 'SIGN_OUT' }
  | { type: 'TOGGLE_FAVORITE'; payload: string }
  | { type: 'ADD_ORDER';       payload: PastOrder };

function reducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'OPEN_AUTH':    return { ...state, isAuthOpen: true, authMode: action.payload, authError: '' };
    case 'CLOSE_AUTH':   return { ...state, isAuthOpen: false, authError: '' };
    case 'OPEN_PROFILE': return { ...state, isProfileOpen: true };
    case 'CLOSE_PROFILE':return { ...state, isProfileOpen: false };
    case 'SET_AUTH_MODE':return { ...state, authMode: action.payload, authError: '' };
    case 'SET_LOADING':  return { ...state, isLoading: action.payload };
    case 'SET_ERROR':    return { ...state, authError: action.payload, isLoading: false };
    case 'SIGN_IN':      return { ...state, user: action.payload, isAuthOpen: false, isLoading: false, authError: '' };
    case 'SIGN_OUT':     return { ...state, user: null, isProfileOpen: false };
    case 'TOGGLE_FAVORITE': {
      if (!state.user) return state;
      const favs = state.user.favorites;
      const updated = favs.includes(action.payload)
        ? favs.filter(id => id !== action.payload)
        : [...favs, action.payload];
      return { ...state, user: { ...state.user, favorites: updated } };
    }
    case 'ADD_ORDER': {
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          orderHistory: [action.payload, ...state.user.orderHistory],
        },
      };
    }
    default: return state;
  }
}

/* ── Context ─────────────────────────────────────────────── */

interface AuthContextType {
  user: User | null;
  isAuthOpen: boolean;
  isProfileOpen: boolean;
  authMode: 'signin' | 'signup';
  authError: string;
  isLoading: boolean;
  openAuth: (mode?: 'signin' | 'signup') => void;
  closeAuth: () => void;
  openProfile: () => void;
  closeProfile: () => void;
  setAuthMode: (m: 'signin' | 'signup') => void;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signOut: () => void;
  toggleFavorite: (itemId: string) => void;
  isFavorite: (itemId: string) => boolean;
  addOrder: (order: PastOrder) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    user: null,
    isAuthOpen: false,
    isProfileOpen: false,
    authMode: 'signin',
    authError: '',
    isLoading: false,
  });

  /* Persist user to localStorage */
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const stored = localStorage.getItem('bc_user');
    if (stored) {
      try { dispatch({ type: 'SIGN_IN', payload: JSON.parse(stored) }); } catch {}
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (state.user) localStorage.setItem('bc_user', JSON.stringify(state.user));
    else localStorage.removeItem('bc_user');
  }, [state.user]);

  /* Mock sign-in: demo@demo.com / any password works, or any creds creates a session */
  const signIn = async (email: string, password: string) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    await new Promise(r => setTimeout(r, 800)); // simulate network

    if (!email.includes('@') || password.length < 6) {
      dispatch({ type: 'SET_ERROR', payload: 'Invalid email or password' });
      return;
    }

    // Use demo user if email matches, otherwise create a session user
    const user: User = email.toLowerCase() === DEMO_USER.email
      ? DEMO_USER
      : {
          id: `usr-${Date.now()}`,
          name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
          email,
          phone: '',
          avatarInitials: email.slice(0, 2).toUpperCase(),
          addresses: [],
          favorites: [],
          orderHistory: [],
        };

    dispatch({ type: 'SIGN_IN', payload: user });
  };

  const signUp = async (name: string, email: string, password: string) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    await new Promise(r => setTimeout(r, 900));

    if (!email.includes('@')) {
      dispatch({ type: 'SET_ERROR', payload: 'Please enter a valid email' });
      return;
    }
    if (password.length < 6) {
      dispatch({ type: 'SET_ERROR', payload: 'Password must be at least 6 characters' });
      return;
    }

    const user: User = {
      id: `usr-${Date.now()}`,
      name: name.trim(),
      email,
      phone: '',
      avatarInitials: name.trim().split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase(),
      addresses: [],
      favorites: [],
      orderHistory: [],
    };
    dispatch({ type: 'SIGN_IN', payload: user });
  };

  const signOut       = ()           => dispatch({ type: 'SIGN_OUT' });
  const openAuth      = (m: 'signin' | 'signup' = 'signin') => dispatch({ type: 'OPEN_AUTH', payload: m });
  const closeAuth     = ()           => dispatch({ type: 'CLOSE_AUTH' });
  const openProfile   = ()           => dispatch({ type: 'OPEN_PROFILE' });
  const closeProfile  = ()           => dispatch({ type: 'CLOSE_PROFILE' });
  const setAuthMode   = (m: 'signin' | 'signup') => dispatch({ type: 'SET_AUTH_MODE', payload: m });
  const toggleFavorite = (id: string) => dispatch({ type: 'TOGGLE_FAVORITE', payload: id });
  const isFavorite    = (id: string) => state.user?.favorites.includes(id) ?? false;
  const addOrder      = (order: PastOrder) => dispatch({ type: 'ADD_ORDER', payload: order });

  return (
    <AuthContext.Provider
      value={{
        user: state.user,
        isAuthOpen: state.isAuthOpen,
        isProfileOpen: state.isProfileOpen,
        authMode: state.authMode,
        authError: state.authError,
        isLoading: state.isLoading,
        openAuth,
        closeAuth,
        openProfile,
        closeProfile,
        setAuthMode,
        signIn,
        signUp,
        signOut,
        toggleFavorite,
        isFavorite,
        addOrder,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
