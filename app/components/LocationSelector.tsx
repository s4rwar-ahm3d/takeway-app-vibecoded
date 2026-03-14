'use client';

import { useLocation } from '../context/LocationContext';
import { locations }   from '../data/locations';
import { BranchLocation } from '../types';

export default function LocationSelector() {
  const { isModalOpen, closeModal, selectLocation, selected } = useLocation();

  if (!isModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-ink/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-cream rounded-3xl w-full max-w-lg shadow-2xl animate-slide-up sm:animate-scale-in overflow-hidden max-h-[85vh] flex flex-col">

        {/* ── Header ──────────────────────────────────────── */}
        <div className="px-6 pt-6 pb-4 border-b border-border flex-shrink-0">
          <div className="flex items-center justify-between mb-1">
            <h2 className="font-display text-xl font-bold text-ink">Choose your branch</h2>
            <button
              onClick={closeModal}
              aria-label="Close"
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-parchment text-ink-3 hover:text-ink transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
          <p className="text-sm text-ink-3">All branches offer free delivery</p>
        </div>

        {/* ── Location list ────────────────────────────────── */}
        <div className="overflow-y-auto scrollbar-thin stagger">
          {locations.map(loc => (
            <LocationCard
              key={loc.id}
              loc={loc}
              isSelected={selected?.id === loc.id}
              onSelect={selectLocation}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function LocationCard({
  loc,
  isSelected,
  onSelect,
}: {
  loc: BranchLocation;
  isSelected: boolean;
  onSelect: (l: BranchLocation) => void;
}) {
  return (
    <button
      onClick={() => onSelect(loc)}
      disabled={!loc.isOpen}
      className={[
        'w-full text-left px-6 py-4 border-b border-border last:border-0 transition-all duration-150',
        'flex items-start gap-4 group',
        loc.isOpen
          ? 'hover:bg-forest-pale cursor-pointer'
          : 'opacity-50 cursor-not-allowed',
        isSelected ? 'bg-forest-pale' : '',
      ].join(' ')}
    >
      {/* Map pin icon */}
      <div className={[
        'w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5',
        isSelected ? 'bg-forest text-amber' : 'bg-parchment text-ink-3',
      ].join(' ')}>
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden>
          <path d="M12 2a7 7 0 0 1 7 7c0 4.9-7 13-7 13S5 13.9 5 9a7 7 0 0 1 7-7zm0 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z"/>
        </svg>
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap mb-0.5">
          <span className="font-display font-bold text-ink text-base">{loc.name}</span>
          <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
            loc.isOpen ? 'bg-success-pale text-success' : 'bg-parchment text-ink-3'
          }`}>
            {loc.isOpen ? 'Open' : 'Closed'}
          </span>
        </div>
        <p className="text-sm text-ink-2 mb-1 truncate">{loc.address}, {loc.postcode}</p>
        <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-ink-3">
          <span>📞 {loc.phone}</span>
          <span>🕐 {loc.hours}</span>
        </div>
      </div>

      {/* Right side: distance + wait */}
      <div className="flex flex-col items-end gap-1 flex-shrink-0">
        <span className="text-xs font-bold text-ink bg-parchment px-2 py-0.5 rounded-full">
          {loc.distance}
        </span>
        {loc.isOpen && (
          <span className="text-[11px] text-ink-3 font-medium">{loc.waitTime}</span>
        )}
        {/* Selected checkmark */}
        {isSelected && (
          <svg viewBox="0 0 24 24" className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="#1C3829" strokeWidth={2.5} aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
          </svg>
        )}
      </div>
    </button>
  );
}
