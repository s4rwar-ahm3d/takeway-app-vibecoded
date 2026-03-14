'use client';

import { MenuItem } from '../types';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

/* Maps category → card-bg class + emoji size tweak */
const CARD_BG: Record<string, string> = {
  Burgers:  'card-bg-burgers',
  Pizza:    'card-bg-pizza',
  Sides:    'card-bg-sides',
  Drinks:   'card-bg-drinks',
  Desserts: 'card-bg-desserts',
};

/* Tag colours — intentional, not random */
const TAG_STYLES: Record<string, string> = {
  vegan:        'bg-forest-pale text-forest font-semibold',
  veggie:       'bg-forest-pale text-forest-mid',
  spicy:        'bg-ember-pale text-ember',
  'gluten-free':'bg-amber-pale text-amber',
  new:          'bg-forest text-amber',
  'chef pick':  'bg-ink text-cream',
};

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden>
      {filled ? (
        <path fill="#E8501A" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
      ) : (
        <path fill="none" stroke="#9E9890" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
      )}
    </svg>
  );
}

interface Props {
  item: MenuItem;
}

export default function MenuCard({ item }: Props) {
  const { items, addItem, updateQty } = useCart();
  const { isFavorite, toggleFavorite, openAuth, user } = useAuth();

  const cartItem = items.find(i => i.id === item.id);
  const qty = cartItem?.quantity ?? 0;
  const favorited = isFavorite(item.id);

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) { openAuth('signin'); return; }
    toggleFavorite(item.id);
  };

  return (
    <article className="group relative bg-cream rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col">

      {/* ── Food image area ─────────────────────────────── */}
      <div className={`relative h-36 sm:h-40 overflow-hidden ${CARD_BG[item.category] ?? ''}`}>

        {/* Subtle dot-grid overlay — adds tactile texture */}
        <div
          className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.18) 1px, transparent 1px)', backgroundSize: '18px 18px' }}
          aria-hidden
        />

        {/* Centred emoji with drop-shadow depth */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="text-6xl select-none drop-shadow-md group-hover:scale-110 transition-transform duration-500 ease-out"
            role="img"
            aria-label={item.name}
          >
            {item.emoji}
          </span>
        </div>

        {/* Popular badge — dark with blur for legibility */}
        {item.popular && (
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1 bg-ink/75 backdrop-blur-sm text-amber text-[11px] font-bold px-2 py-0.5 rounded-full">
            ⭐ Popular
          </div>
        )}

        {/* Favourite button */}
        <button
          onClick={handleFavorite}
          aria-label={favorited ? 'Remove from favourites' : 'Add to favourites'}
          className="absolute top-2.5 right-2.5 w-7 h-7 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:scale-110 transition-transform"
        >
          <HeartIcon filled={favorited} />
        </button>
      </div>

      {/* ── Card body ────────────────────────────────────── */}
      <div className="p-3.5 flex flex-col flex-1">
        <div className="flex-1">
          <h3 className="font-display font-semibold text-ink text-sm leading-snug mb-1">
            {item.name}
          </h3>
          {item.description && (
            <p className="text-xs text-ink-3 leading-relaxed line-clamp-2 mb-2">
              {item.description}
            </p>
          )}

          {/* Item tags */}
          {item.tags && item.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-2">
              {item.tags.map(tag => (
                <span
                  key={tag}
                  className={`text-[10px] px-1.5 py-0.5 rounded-full capitalize ${TAG_STYLES[tag] ?? 'bg-parchment text-ink-2'}`}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* ── Price + add-to-cart control ─────────────────── */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <div>
            <span className="text-base font-bold text-ink">£{item.price.toFixed(2)}</span>
            {item.calories != null && (
              <span className="text-[11px] text-ink-3 ml-1.5">{item.calories} cal</span>
            )}
          </div>

          {qty === 0 ? (
            /* "Add" button */
            <button
              onClick={() => addItem(item)}
              className="flex items-center gap-1 bg-ember hover:bg-ember-dark active:scale-95 text-white text-xs font-bold px-3 py-1.5 rounded-full transition-all duration-150"
              aria-label={`Add ${item.name} to cart`}
            >
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/>
              </svg>
              Add
            </button>
          ) : (
            /* Inline quantity stepper */
            <div className="flex items-center gap-1 bg-linen border border-border rounded-full px-1 py-0.5">
              <button
                onClick={() => updateQty(item.id, qty - 1)}
                aria-label="Decrease quantity"
                className="w-6 h-6 flex items-center justify-center rounded-full bg-white border border-border text-ink-2 hover:text-ember hover:border-ember transition-colors font-bold leading-none text-base"
              >
                −
              </button>
              <span className="w-5 text-center text-sm font-bold text-ink">{qty}</span>
              <button
                onClick={() => updateQty(item.id, qty + 1)}
                aria-label="Increase quantity"
                className="w-6 h-6 flex items-center justify-center rounded-full bg-ember text-white hover:bg-ember-dark transition-colors font-bold leading-none text-base"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
