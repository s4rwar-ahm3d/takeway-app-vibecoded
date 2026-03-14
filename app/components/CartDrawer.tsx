'use client';

import { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const {
    items, isCartOpen, closeCart,
    updateQty, removeItem,
    subtotal, discount, deliveryFee, total, totalItems,
    appliedPromo, promoInput, promoError,
    setPromoInput, applyPromoCode, clearPromo,
    placeOrder,
  } = useCart();

  const [promoFocused, setPromoFocused] = useState(false);

  const promoStatus = appliedPromo ? 'success' : promoError ? 'error' : 'idle';

  return (
    <>
      {/* ── Backdrop ────────────────────────────────────────── */}
      <div
        className={`fixed inset-0 z-40 bg-ink/40 backdrop-blur-sm transition-opacity duration-300 ${
          isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeCart}
        aria-hidden
      />

      {/* ── Panel ───────────────────────────────────────────── */}
      <aside
        role="dialog"
        aria-label="Your cart"
        aria-modal="true"
        className={`fixed top-0 right-0 z-50 h-full w-full sm:w-[420px] bg-cream flex flex-col shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* ── Header ──────────────────────────────────────── */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl">🛒</span>
            <h2 className="font-display text-lg font-bold text-ink">Your Order</h2>
            {totalItems > 0 && (
              <span className="bg-ember-pale text-ember text-xs font-bold px-2 py-0.5 rounded-full">
                {totalItems} {totalItems === 1 ? 'item' : 'items'}
              </span>
            )}
          </div>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-parchment text-ink-3 hover:text-ink transition-colors"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* ── Empty state ──────────────────────────────────── */}
        {items.length === 0 && (
          <div className="flex-1 flex flex-col items-center justify-center gap-5 px-8 text-center">
            <div className="w-20 h-20 bg-parchment rounded-2xl flex items-center justify-center text-4xl">
              🛒
            </div>
            <div>
              <p className="font-display text-xl font-bold text-ink mb-1">Nothing here yet</p>
              <p className="text-sm text-ink-3">Add something delicious to get started</p>
            </div>
            <button
              onClick={closeCart}
              className="mt-1 bg-forest hover:bg-forest-mid text-white font-semibold px-6 py-2.5 rounded-full text-sm transition-colors"
            >
              Browse Menu
            </button>
          </div>
        )}

        {items.length > 0 && (
          <>
            {/* ── Item list ───────────────────────────────── */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-2 scrollbar-thin">
              {items.map(item => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 bg-white rounded-xl p-3 border border-border/50 hover:border-border transition-colors"
                >
                  <span className="text-3xl flex-shrink-0" role="img" aria-label={item.name}>{item.emoji}</span>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-ink truncate">{item.name}</p>
                    <p className="text-xs text-ink-3">£{item.price.toFixed(2)} each</p>
                  </div>

                  {/* Stepper */}
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => updateQty(item.id, item.quantity - 1)}
                      aria-label="Decrease"
                      className="w-7 h-7 flex items-center justify-center rounded-full bg-linen border border-border text-ink-2 hover:border-ember hover:text-ember transition-colors font-bold leading-none"
                    >−</button>
                    <span className="w-5 text-center text-sm font-bold text-ink">{item.quantity}</span>
                    <button
                      onClick={() => updateQty(item.id, item.quantity + 1)}
                      aria-label="Increase"
                      className="w-7 h-7 flex items-center justify-center rounded-full bg-forest text-white hover:bg-forest-mid transition-colors font-bold leading-none"
                    >+</button>
                  </div>

                  {/* Line total + remove */}
                  <div className="text-right min-w-[52px]">
                    <p className="text-sm font-bold text-ink">£{(item.price * item.quantity).toFixed(2)}</p>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-[11px] text-ink-3 hover:text-danger transition-colors mt-0.5"
                    >Remove</button>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Promo code ─────────────────────────────── */}
            <div className="px-5 py-3 border-t border-border flex-shrink-0">
              {appliedPromo ? (
                /* Applied state */
                <div className="flex items-center justify-between bg-success-pale border border-success/30 rounded-xl px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 flex-shrink-0" fill="none" stroke="#2D9B6E" strokeWidth={2.5} aria-hidden>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
                    </svg>
                    <div>
                      <p className="text-xs font-bold text-success">{appliedPromo.code}</p>
                      <p className="text-[11px] text-success/80">{appliedPromo.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={clearPromo}
                    className="text-xs text-success/70 hover:text-success font-semibold"
                  >Remove</button>
                </div>
              ) : (
                /* Input state */
                <div className="flex gap-2">
                  <div className="flex-1">
                    <input
                      value={promoInput}
                      onChange={e => setPromoInput(e.target.value.toUpperCase())}
                      onFocus={() => setPromoFocused(true)}
                      onBlur={() => setPromoFocused(false)}
                      onKeyDown={e => e.key === 'Enter' && applyPromoCode()}
                      placeholder="Promo code"
                      maxLength={20}
                      className={[
                        'w-full px-4 py-2.5 rounded-xl border text-sm font-medium tracking-wider',
                        'bg-white text-ink placeholder:text-ink-4 outline-none',
                        'transition-all duration-150',
                        promoError
                          ? 'border-danger focus:shadow-[0_0_0_3px_rgba(201,64,64,0.1)]'
                          : promoFocused
                          ? 'border-forest shadow-[0_0_0_3px_rgba(28,56,41,0.07)]'
                          : 'border-border',
                      ].join(' ')}
                    />
                    {promoError && (
                      <p className="text-[11px] text-danger mt-1 px-1">{promoError}</p>
                    )}
                  </div>
                  <button
                    onClick={applyPromoCode}
                    disabled={!promoInput.trim()}
                    className="px-4 py-2.5 bg-forest disabled:bg-ink-4 text-white text-sm font-bold rounded-xl hover:bg-forest-mid transition-colors disabled:cursor-not-allowed"
                  >
                    Apply
                  </button>
                </div>
              )}
              {/* Hint */}
              {!appliedPromo && !promoError && (
                <p className="text-[11px] text-ink-3 mt-1.5 px-1">Try: WELCOME10 · FIRST20 · FREEDELIVERY</p>
              )}
            </div>

            {/* ── Order summary & CTA ─────────────────────── */}
            <div className="px-5 pb-6 pt-3 border-t border-border flex-shrink-0 space-y-3 bg-cream">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-ink-2">
                  <span>Subtotal</span>
                  <span>£{subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-success font-semibold">
                    <span>Discount ({appliedPromo?.code})</span>
                    <span>−£{discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-ink-2">
                  <span>Delivery</span>
                  <span>
                    {deliveryFee === 0
                      ? <span className="text-success font-semibold">Free</span>
                      : `£${deliveryFee.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-base text-ink pt-2 border-t border-border">
                  <span>Total</span>
                  <span>£{total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={placeOrder}
                className="w-full bg-ember hover:bg-ember-dark active:scale-[0.98] text-white font-bold py-3.5 rounded-xl text-base transition-all shadow-sm"
              >
                Place Order · £{total.toFixed(2)}
              </button>
              <p className="text-center text-xs text-ink-3">
                🕐 Estimated delivery: 25–35 minutes
              </p>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
