'use client';

import { useState }   from 'react';
import { useAuth }    from '../context/AuthContext';
import { useMenu }    from '../context/MenuContext'; // ← API data, not hardcoded

type Tab = 'orders' | 'favourites' | 'account';

const STATUS_STYLES = {
  delivered:    'bg-success-pale text-success',
  'on the way': 'bg-amber-pale text-amber',
  processing:   'bg-ember-pale text-ember',
};

export default function UserProfile() {
  const { user, isProfileOpen, closeProfile, signOut, toggleFavorite } = useAuth();
  const menuItems = useMenu(); // items come from the API via MenuContext
  const [tab, setTab] = useState<Tab>('orders');

  if (!user) return null;

  const favouriteItems = menuItems.filter(m => user.favorites.includes(m.id));

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-ink/40 backdrop-blur-sm transition-opacity duration-300 ${
          isProfileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeProfile}
        aria-hidden
      />

      {/* Panel */}
      <aside
        role="dialog"
        aria-label="Your profile"
        aria-modal="true"
        className={`fixed top-0 right-0 z-50 h-full w-full sm:w-[420px] bg-cream flex flex-col shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isProfileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* ── Profile header ──────────────────────────────── */}
        <div className="bg-forest px-5 pt-5 pb-4 flex-shrink-0">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber flex items-center justify-center text-forest font-display font-bold text-lg flex-shrink-0">
                {user.avatarInitials}
              </div>
              <div>
                <p className="font-display font-bold text-white text-lg leading-tight">{user.name}</p>
                <p className="text-white/60 text-xs">{user.email}</p>
              </div>
            </div>
            <button
              onClick={closeProfile}
              aria-label="Close profile"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-4 mb-4">
            {[
              { value: user.orderHistory.length, label: 'Orders' },
              { value: user.favorites.length,    label: 'Favourites' },
              { value: user.addresses.length,    label: 'Addresses' },
            ].map(({ value, label }, i) => (
              <div key={label} className="flex items-center gap-4">
                {i > 0 && <div className="w-px h-6 bg-white/10" />}
                <div className="text-center">
                  <p className="text-white font-bold text-lg leading-none">{value}</p>
                  <p className="text-white/50 text-[11px] mt-0.5">{label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-1 bg-white/10 p-1 rounded-full">
            {([['orders', 'Orders'], ['favourites', 'Favourites'], ['account', 'Account']] as [Tab, string][]).map(
              ([t, label]) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={[
                    'flex-1 py-1.5 rounded-full text-xs font-bold transition-all duration-200',
                    tab === t ? 'bg-white text-forest' : 'text-white/70 hover:text-white',
                  ].join(' ')}
                >
                  {label}
                </button>
              )
            )}
          </div>
        </div>

        {/* ── Tab content ──────────────────────────────────── */}
        <div className="flex-1 overflow-y-auto scrollbar-thin">

          {/* ORDERS */}
          {tab === 'orders' && (
            <div className="p-5 space-y-3">
              {user.orderHistory.length === 0 ? (
                <EmptyState icon="🧾" text="No orders yet" sub="Your order history will appear here" />
              ) : (
                user.orderHistory.map(order => (
                  <div key={order.id} className="bg-white border border-border rounded-2xl overflow-hidden">
                    <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-ink">{order.id}</p>
                        <p className="text-[11px] text-ink-3">
                          {order.locationName} ·{' '}
                          {new Date(order.date).toLocaleDateString('en-GB', {
                            day: 'numeric', month: 'short', year: 'numeric',
                          })}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full capitalize ${STATUS_STYLES[order.status]}`}>
                          {order.status}
                        </span>
                        <span className="text-sm font-bold text-ink">£{order.total.toFixed(2)}</span>
                      </div>
                    </div>
                    <div className="px-4 py-2.5">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 py-1">
                          <span className="text-base">{item.emoji}</span>
                          <span className="text-xs text-ink-2 flex-1 truncate">{item.qty}× {item.name}</span>
                          <span className="text-xs font-semibold text-ink">£{(item.price * item.qty).toFixed(2)}</span>
                        </div>
                      ))}
                      {order.promoApplied && (
                        <p className="text-[11px] text-success font-semibold mt-1">🎟 {order.promoApplied} applied</p>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* FAVOURITES */}
          {tab === 'favourites' && (
            <div className="p-5">
              {favouriteItems.length === 0 ? (
                <EmptyState icon="🤍" text="No favourites yet" sub="Tap the heart on any dish to save it here" />
              ) : (
                <div className="grid grid-cols-2 gap-3 stagger">
                  {favouriteItems.map(item => (
                    <div key={item.id} className="bg-white border border-border rounded-2xl overflow-hidden">
                      <div className="h-20 flex items-center justify-center text-4xl bg-linen relative">
                        {item.emoji}
                        <button
                          onClick={() => toggleFavorite(item.id)}
                          aria-label="Remove from favourites"
                          className="absolute top-1.5 right-1.5 w-6 h-6 bg-white rounded-full flex items-center justify-center text-ember hover:scale-110 transition-transform shadow-sm"
                        >
                          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden>
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                      </div>
                      <div className="px-2.5 py-2">
                        <p className="text-xs font-bold text-ink line-clamp-1">{item.name}</p>
                        <p className="text-xs text-ember font-semibold">£{item.price.toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ACCOUNT */}
          {tab === 'account' && (
            <div className="p-5 space-y-4">
              <div>
                <p className="text-xs font-bold text-ink-3 uppercase tracking-widest mb-2">Saved Addresses</p>
                {user.addresses.length === 0 ? (
                  <p className="text-sm text-ink-3">No addresses saved</p>
                ) : (
                  user.addresses.map(addr => (
                    <div key={addr.id} className="flex items-start gap-3 bg-white border border-border rounded-xl px-4 py-3 mb-2">
                      <span className="text-lg">{addr.label === 'Home' ? '🏠' : addr.label === 'Work' ? '💼' : '📍'}</span>
                      <div className="flex-1">
                        <p className="text-xs font-bold text-ink">{addr.label}</p>
                        <p className="text-sm text-ink-2">{addr.line1}</p>
                        <p className="text-xs text-ink-3">{addr.postcode}</p>
                      </div>
                      {addr.isDefault && (
                        <span className="text-[11px] font-bold text-forest bg-forest-pale px-2 py-0.5 rounded-full">Default</span>
                      )}
                    </div>
                  ))
                )}
              </div>

              <div>
                <p className="text-xs font-bold text-ink-3 uppercase tracking-widest mb-2">Account Details</p>
                <div className="bg-white border border-border rounded-xl divide-y divide-border">
                  {[
                    { label: 'Name',  value: user.name },
                    { label: 'Email', value: user.email },
                    { label: 'Phone', value: user.phone || '—' },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex items-center justify-between px-4 py-3">
                      <span className="text-xs font-semibold text-ink-3">{label}</span>
                      <span className="text-sm text-ink truncate max-w-[180px]">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={signOut}
                className="w-full flex items-center justify-center gap-2 border border-danger/30 bg-danger-pale text-danger font-semibold py-3 rounded-xl text-sm hover:bg-danger/10 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Sign out
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}

function EmptyState({ icon, text, sub }: { icon: string; text: string; sub: string }) {
  return (
    <div className="flex flex-col items-center gap-3 py-12 text-center">
      <span className="text-4xl">{icon}</span>
      <div>
        <p className="font-display font-bold text-ink mb-1">{text}</p>
        <p className="text-xs text-ink-3">{sub}</p>
      </div>
    </div>
  );
}
