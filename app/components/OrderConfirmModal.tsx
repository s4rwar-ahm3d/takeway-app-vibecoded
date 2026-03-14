'use client';

import { useCart }     from '../context/CartContext';
import { useLocation } from '../context/LocationContext';

export default function OrderConfirmModal() {
  const { isOrderPlaced, orderNumber, closeConfirm } = useCart();
  const { selected } = useLocation();

  if (!isOrderPlaced) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-ink/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-cream rounded-3xl w-full max-w-sm p-7 shadow-2xl animate-scale-in">

        {/* Animated checkmark */}
        <div className="w-16 h-16 bg-success-pale rounded-2xl flex items-center justify-center mx-auto mb-5">
          <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="#2D9B6E" strokeWidth={2.5} aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
          </svg>
        </div>

        <h2 className="font-display text-2xl font-bold text-ink text-center mb-1">
          Order Confirmed!
        </h2>
        <p className="text-ink-3 text-sm text-center mb-5">
          We're preparing your food now
        </p>

        {/* Order details card */}
        <div className="bg-white border border-border rounded-2xl divide-y divide-border mb-5">
          <div className="flex items-center justify-between px-4 py-3">
            <span className="text-xs font-semibold text-ink-3 uppercase tracking-widest">Order</span>
            <span className="font-display font-bold text-ink text-sm">{orderNumber}</span>
          </div>
          {selected && (
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-xs font-semibold text-ink-3 uppercase tracking-widest">Branch</span>
              <span className="text-sm font-semibold text-ink">{selected.name}</span>
            </div>
          )}
          <div className="flex items-center justify-between px-4 py-3">
            <span className="text-xs font-semibold text-ink-3 uppercase tracking-widest">Estimated</span>
            <span className="text-sm font-bold text-ember">25–35 min</span>
          </div>
        </div>

        {/* Progress dots — decorative */}
        <div className="flex items-center gap-2 justify-center mb-5">
          {['Order received', 'Preparing', 'On the way'].map((step, i) => (
            <div key={step} className="flex items-center gap-1.5">
              <div className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-success animate-pulse' : 'bg-border'}`} />
              <span className={`text-[11px] font-medium ${i === 0 ? 'text-success' : 'text-ink-3'}`}>
                {step}
              </span>
              {i < 2 && <span className="text-border text-xs mx-0.5">›</span>}
            </div>
          ))}
        </div>

        <button
          onClick={closeConfirm}
          className="w-full bg-forest hover:bg-forest-mid active:scale-[0.98] text-white font-bold py-3 rounded-xl text-sm transition-all"
        >
          Back to Menu
        </button>
      </div>
    </div>
  );
}
