'use client';

/*
  MenuShell — the interactive client layer of the page.
  The server component (page.tsx) fetches menu items from the API,
  then passes them here. This component:
    1. Wraps the tree in MenuProvider so every client component
       (UserProfile favourites, etc.) can access items via useMenu()
    2. Owns the activeCategory filter state
    3. Renders the full page UI
*/

import { useState }      from 'react';
import { MenuItem, Category } from '../types';
import { MenuProvider }  from '../context/MenuContext';
import { useLocation }   from '../context/LocationContext';

import Header            from './Header';
import CategoryFilter    from './CategoryFilter';
import MenuCard          from './MenuCard';
import CartDrawer        from './CartDrawer';
import OrderConfirmModal from './OrderConfirmModal';
import AuthModal         from './AuthModal';
import LocationSelector  from './LocationSelector';
import UserProfile       from './UserProfile';

const CATEGORY_ORDER: Exclude<Category, 'All'>[] = [
  'Burgers', 'Pizza', 'Sides', 'Drinks', 'Desserts',
];

interface Props {
  items: MenuItem[];
}

export default function MenuShell({ items }: Props) {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const { selected, openModal } = useLocation();

  const filtered =
    activeCategory === 'All'
      ? items
      : items.filter(i => i.category === activeCategory);

  const categoryCounts = CATEGORY_ORDER.reduce(
    (acc, cat) => ({ ...acc, [cat]: items.filter(i => i.category === cat).length }),
    {} as Partial<Record<Category, number>>
  );

  return (
    /* MenuProvider makes items available to any child via useMenu() */
    <MenuProvider items={items}>
      <main className="min-h-screen bg-linen">
        <Header />
        <CategoryFilter
          selected={activeCategory}
          onChange={setActiveCategory}
          counts={categoryCounts}
        />

        {/* ── Hero ──────────────────────────────────────── */}
        <section className="relative bg-forest overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: 'radial-gradient(circle, white 1.5px, transparent 1.5px)',
              backgroundSize: '24px 24px',
            }}
            aria-hidden
          />
          <div
            className="absolute right-4 sm:right-16 top-1/2 -translate-y-1/2 text-[160px] sm:text-[200px] opacity-[0.08] select-none pointer-events-none leading-none"
            aria-hidden
          >
            🍕
          </div>

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
            <p className="text-forest-light text-xs font-bold tracking-[0.18em] uppercase mb-3">
              Handcrafted food
            </p>
            <h2 className="font-display text-white text-4xl sm:text-5xl font-bold leading-[1.1] mb-5">
              Good ingredients.<br />
              <span className="text-amber">Fast delivery.</span>
            </h2>

            <div className="flex flex-wrap gap-2 mb-6">
              {['Free delivery', '25–35 min', '4.8 ★ (2.4k reviews)'].map(t => (
                <span
                  key={t}
                  className="bg-white/10 backdrop-blur-sm text-white/90 text-xs font-semibold px-3 py-1.5 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>

            {selected && (
              <button
                onClick={openModal}
                className="flex items-center gap-2 bg-amber/90 hover:bg-amber text-forest font-bold text-sm px-4 py-2.5 rounded-full transition-colors shadow-sm"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-forest" aria-hidden>
                  <path d="M12 2a7 7 0 0 1 7 7c0 4.9-7 13-7 13S5 13.9 5 9a7 7 0 0 1 7-7zm0 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z" />
                </svg>
                Ordering from {selected.name} · {selected.waitTime}
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-forest/60" aria-hidden>
                  <path d="M7 10l5 5 5-5z" />
                </svg>
              </button>
            )}
          </div>
        </section>

        {/* ── Menu ──────────────────────────────────────── */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          {activeCategory === 'All' ? (
            <div className="space-y-10">
              {CATEGORY_ORDER.map(cat => {
                const catItems = items.filter(i => i.category === cat);
                if (catItems.length === 0) return null;
                return (
                  <section key={cat} className="animate-fade-up">
                    <div className="flex items-center gap-4 mb-4">
                      <h3 className="font-display text-xl font-bold text-ink">{cat}</h3>
                      <div className="flex-1 h-px bg-border" aria-hidden />
                      <button
                        onClick={() => setActiveCategory(cat)}
                        className="text-xs font-semibold text-ink-3 hover:text-ember transition-colors whitespace-nowrap"
                      >
                        See all →
                      </button>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 stagger">
                      {catItems.map(item => (
                        <MenuCard key={item.id} item={item} />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          ) : (
            <div className="animate-fade-up">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-display text-2xl font-bold text-ink">{activeCategory}</h3>
                <span className="text-sm text-ink-3">{filtered.length} items</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 stagger">
                {filtered.map(item => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ── Footer ────────────────────────────────────── */}
        <footer className="mt-12 border-t border-border bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-forest flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-amber" aria-hidden>
                    <path d="M12 2C8 6 6 10 8 14c1 2 3 3.5 5 4-1-2-1-4 0-6 1 2 2 4 1.5 6.5A6 6 0 0 0 18 13c0-4-2-7.5-6-11z" />
                  </svg>
                </div>
                <div>
                  <p className="font-display font-bold text-ink">Bites &amp; Co</p>
                  <p className="text-xs text-ink-3">Open daily · 11am – 11pm</p>
                </div>
              </div>
              <div className="flex gap-6 text-xs text-ink-3">
                {['Privacy', 'Terms', 'Allergens', 'Contact'].map(l => (
                  <a key={l} href="#" className="hover:text-ink transition-colors">{l}</a>
                ))}
              </div>
            </div>
            <p className="text-[11px] text-ink-4 mt-6">
              © 2026 Bites &amp; Co. All prices include VAT. Free delivery on all orders.
            </p>
          </div>
        </footer>

        {/* ── Overlays ──────────────────────────────────── */}
        <CartDrawer />
        <OrderConfirmModal />
        <AuthModal />
        <LocationSelector />
        <UserProfile />
      </main>
    </MenuProvider>
  );
}
