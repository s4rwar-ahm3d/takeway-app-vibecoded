'use client';

import { Category } from '../types';

const TABS: { cat: Category; icon: string; label: string }[] = [
  { cat: 'All',      icon: '✦',  label: 'All'      },
  { cat: 'Burgers',  icon: '🍔',  label: 'Burgers'  },
  { cat: 'Pizza',    icon: '🍕',  label: 'Pizza'    },
  { cat: 'Sides',    icon: '🍟',  label: 'Sides'    },
  { cat: 'Drinks',   icon: '🥤',  label: 'Drinks'   },
  { cat: 'Desserts', icon: '🍦',  label: 'Desserts' },
];

interface Props {
  selected: Category;
  onChange: (cat: Category) => void;
  counts: Partial<Record<Category, number>>;
}

export default function CategoryFilter({ selected, onChange, counts }: Props) {
  return (
    /* Sticky just below the header (top-16 = 4rem) */
    <nav
      className="sticky top-16 z-20 bg-cream/95 backdrop-blur-md border-b border-border"
      aria-label="Menu categories"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex gap-1 py-2.5 overflow-x-auto scrollbar-hide">
          {TABS.map(({ cat, icon, label }) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                onClick={() => onChange(cat)}
                aria-current={active ? 'page' : undefined}
                className={[
                  'flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-semibold',
                  'whitespace-nowrap transition-all duration-200 select-none',
                  active
                    ? 'bg-forest text-white shadow-sm'
                    : 'text-ink-2 hover:bg-parchment hover:text-ink',
                ].join(' ')}
              >
                <span className={active ? 'text-amber' : ''}>{icon}</span>
                <span>{label}</span>
                {/* Show count badge only on non-All tabs */}
                {cat !== 'All' && counts[cat] != null && (
                  <span
                    className={[
                      'text-[11px] font-bold px-1.5 py-px rounded-full',
                      active ? 'bg-white/20 text-white' : 'bg-parchment text-ink-3',
                    ].join(' ')}
                  >
                    {counts[cat]}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
