'use client';

import { useCart }     from '../context/CartContext';
import { useAuth }     from '../context/AuthContext';
import { useLocation } from '../context/LocationContext';

export default function Header() {
  const { totalItems, total, openCart } = useCart();
  const { user, openAuth, openProfile } = useAuth();
  const { selected, openModal }         = useLocation();

  return (
    <header className="sticky top-0 z-30 bg-cream/95 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-3">

        {/* ── Brand mark ──────────────────────────────────── */}
        <div className="flex items-center gap-2.5 mr-auto">
          {/* Logomark: stylised leaf + flame in forest green */}
          <div className="w-9 h-9 rounded-xl bg-forest flex items-center justify-center flex-shrink-0 shadow-sm">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-amber" aria-hidden>
              <path d="M12 2C8 6 6 10 8 14c1 2 3 3.5 5 4-1-2-1-4 0-6 1 2 2 4 1.5 6.5A6 6 0 0 0 18 13c0-4-2-7.5-6-11z"/>
            </svg>
          </div>
          <div className="leading-tight">
            <span className="font-display text-xl font-bold text-ink tracking-tight">
              Bites <span className="text-ember">&amp;</span> Co
            </span>
            <p className="text-[11px] text-ink-3 font-medium hidden sm:block">
              Handcrafted · Fast delivery
            </p>
          </div>
        </div>

        {/* ── Location pill ────────────────────────────────── */}
        <button
          onClick={openModal}
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-linen hover:bg-parchment transition-colors text-sm text-ink-2 font-medium max-w-[200px] truncate"
        >
          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-ember flex-shrink-0" aria-hidden>
            <path d="M12 2a7 7 0 0 1 7 7c0 4.9-7 13-7 13S5 13.9 5 9a7 7 0 0 1 7-7zm0 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z"/>
          </svg>
          <span className="truncate">{selected?.name ?? 'Choose branch'}</span>
          <svg viewBox="0 0 24 24" className="w-3 h-3 fill-ink-3 flex-shrink-0" aria-hidden>
            <path d="M7 10l5 5 5-5z"/>
          </svg>
        </button>

        {/* ── User / Auth ─────────────────────────────────── */}
        {user ? (
          <button
            onClick={openProfile}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-linen hover:bg-parchment transition-colors text-sm font-semibold text-ink"
            aria-label="Open profile"
          >
            <span className="w-6 h-6 rounded-full bg-forest flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {user.avatarInitials}
            </span>
            <span className="hidden sm:inline max-w-[80px] truncate">{user.name.split(' ')[0]}</span>
          </button>
        ) : (
          <button
            onClick={() => openAuth('signin')}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-linen hover:bg-parchment transition-colors text-sm font-medium text-ink-2"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-ink-3" aria-hidden>
              <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-5.33 0-8 2.67-8 4v2h16v-2c0-1.33-2.67-4-8-4z"/>
            </svg>
            Sign in
          </button>
        )}

        {/* ── Cart button ─────────────────────────────────── */}
        <button
          onClick={openCart}
          className="relative flex items-center gap-2 bg-forest hover:bg-forest-mid active:scale-95 text-white pl-3.5 pr-4 py-2 rounded-full font-semibold text-sm transition-all duration-200 shadow-sm"
          aria-label={`Open cart, ${totalItems} items`}
        >
          {/* Cart icon */}
          <svg viewBox="0 0 24 24" className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <span className="hidden sm:inline">
            {totalItems > 0 ? `£${total.toFixed(2)}` : 'Cart'}
          </span>
          {/* Badge */}
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-amber text-ink text-xs font-bold min-w-[20px] h-5 px-1 rounded-full flex items-center justify-center shadow-sm animate-pop">
              {totalItems > 9 ? '9+' : totalItems}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
