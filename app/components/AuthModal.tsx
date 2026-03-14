'use client';

import { useState, FormEvent } from 'react';
import { useAuth } from '../context/AuthContext';

export default function AuthModal() {
  const { isAuthOpen, closeAuth, authMode, setAuthMode, authError, isLoading, signIn, signUp } =
    useAuth();

  const [name,     setName]     = useState('');
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [showPass,  setShowPass] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (authMode === 'signin') {
      await signIn(email, password);
    } else {
      await signUp(name, email, password);
    }
  };

  if (!isAuthOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-ink/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-cream rounded-3xl w-full max-w-md shadow-2xl animate-scale-in overflow-hidden">

        {/* ── Header ──────────────────────────────────────── */}
        <div className="relative px-6 pt-6 pb-4 bg-forest">
          <button
            onClick={closeAuth}
            aria-label="Close"
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>

          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-3">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-amber" aria-hidden>
              <path d="M12 2C8 6 6 10 8 14c1 2 3 3.5 5 4-1-2-1-4 0-6 1 2 2 4 1.5 6.5A6 6 0 0 0 18 13c0-4-2-7.5-6-11z"/>
            </svg>
          </div>

          <h2 className="font-display text-2xl font-bold text-white">
            {authMode === 'signin' ? 'Welcome back' : 'Create account'}
          </h2>
          <p className="text-white/70 text-sm mt-0.5">
            {authMode === 'signin'
              ? 'Sign in to access your orders & favourites'
              : 'Join Bites & Co for faster ordering'}
          </p>

          {/* Tab switcher */}
          <div className="flex gap-1 mt-4 bg-white/10 p-1 rounded-full w-fit">
            {(['signin', 'signup'] as const).map(m => (
              <button
                key={m}
                onClick={() => setAuthMode(m)}
                className={[
                  'px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200',
                  authMode === m ? 'bg-white text-forest' : 'text-white/70 hover:text-white',
                ].join(' ')}
              >
                {m === 'signin' ? 'Sign in' : 'Sign up'}
              </button>
            ))}
          </div>
        </div>

        {/* ── Form ────────────────────────────────────────── */}
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-3">

          {authMode === 'signup' && (
            <div className="float-label">
              <input
                type="text"
                id="name"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder=" "
                required
                autoComplete="name"
              />
              <label htmlFor="name">Full name</label>
            </div>
          )}

          <div className="float-label">
            <input
              type="email"
              id="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder=" "
              required
              autoComplete="email"
            />
            <label htmlFor="email">Email address</label>
          </div>

          <div className="float-label">
            <input
              type={showPass ? 'text' : 'password'}
              id="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder=" "
              required
              minLength={6}
              autoComplete={authMode === 'signin' ? 'current-password' : 'new-password'}
            />
            <label htmlFor="password">Password</label>
            <button
              type="button"
              onClick={() => setShowPass(p => !p)}
              className="absolute right-3.5 top-4 text-ink-3 hover:text-ink transition-colors"
              aria-label={showPass ? 'Hide password' : 'Show password'}
            >
              {showPass ? (
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24M1 1l22 22"/></svg>
              ) : (
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden><path d="M1 12S5 4 12 4s11 8 11 8-4 8-11 8S1 12 1 12zm11-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>
              )}
            </button>
          </div>

          {/* Error */}
          {authError && (
            <div className="flex items-center gap-2 bg-danger-pale border border-danger/20 rounded-xl px-3 py-2.5 animate-slide-up">
              <svg viewBox="0 0 24 24" className="w-4 h-4 flex-shrink-0 fill-danger" aria-hidden><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
              <p className="text-xs text-danger font-medium">{authError}</p>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-ember hover:bg-ember-dark disabled:bg-ink-4 text-white font-bold py-3.5 rounded-xl text-sm transition-colors mt-1 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <svg className="w-4 h-4 animate-spin-slow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden>
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                </svg>
                <span>{authMode === 'signin' ? 'Signing in…' : 'Creating account…'}</span>
              </>
            ) : (
              authMode === 'signin' ? 'Sign in' : 'Create account'
            )}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 py-1">
            <div className="flex-1 h-px bg-border"/>
            <span className="text-xs text-ink-3 font-medium">or</span>
            <div className="flex-1 h-px bg-border"/>
          </div>

          {/* Social buttons — mock, visual only */}
          {['Continue with Google', 'Continue with Apple'].map((label, i) => (
            <button
              key={label}
              type="button"
              onClick={() => signIn('social@demo.com', 'demo123')}
              className="w-full flex items-center justify-center gap-3 border border-border bg-white hover:bg-linen rounded-xl py-3 text-sm font-semibold text-ink transition-colors"
            >
              <span className="text-lg">{i === 0 ? 'G' : '🍎'}</span>
              {label}
            </button>
          ))}

          {/* Hint for demo */}
          <p className="text-center text-[11px] text-ink-3 pt-1">
            Demo: use <span className="font-bold">alex@demo.com</span> + any password
          </p>
        </form>
      </div>
    </div>
  );
}
