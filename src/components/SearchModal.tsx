import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Search, Sparkles, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CHARACTERS, REALMS } from '../data/characters';
import { PRODUCTS } from '../data/products';
import { formatPrice, getRealmLabel } from '../utils/format';

export const SearchModal: React.FC = () => {
  const {
    isSearchOpen,
    setIsSearchOpen,
    currency,
    setSelectedProduct,
    setActivePage,
    setUniverseFocusRealm,
  } = useApp();
  const [query, setQuery] = useState('');

  const trimmed = query.trim().toLowerCase();

  const matchingProducts = useMemo(() => {
    if (!trimmed) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.subtitle.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed) ||
        p.realm.toLowerCase().includes(trimmed) ||
        p.sku.toLowerCase().includes(trimmed)
    ).slice(0, 6);
  }, [trimmed]);

  const matchingCharacters = useMemo(() => {
    if (!trimmed) return CHARACTERS.slice(0, 3);
    return CHARACTERS.filter(
      (c) =>
        c.name.toLowerCase().includes(trimmed) ||
        c.epithet.toLowerCase().includes(trimmed) ||
        c.sacredRelic.toLowerCase().includes(trimmed) ||
        c.realm.toLowerCase().includes(trimmed)
    ).slice(0, 4);
  }, [trimmed]);

  const matchingRealms = useMemo(() => {
    if (!trimmed) return [];
    return REALMS.filter(
      (r) =>
        r.name.toLowerCase().includes(trimmed) ||
        r.subtitle.toLowerCase().includes(trimmed) ||
        r.element.toLowerCase().includes(trimmed)
    );
  }, [trimmed]);

  if (!isSearchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-obsidian-900/75 px-4 pt-16 backdrop-blur-sm sm:pt-24"
      onClick={() => setIsSearchOpen(false)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-3xl border border-gold-500/40 bg-ivory-50 shadow-elevated"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-ivory-300 px-5 py-4">
          <Search className="h-5 w-5 text-gold-600" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sculptures, deities, sacred relics, or Lokas..."
            className="w-full bg-transparent text-sm text-obsidian-900 placeholder:text-obsidian-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory-300 text-obsidian-600 hover:bg-ivory-200"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[65vh] space-y-6 overflow-y-auto p-5">
          {matchingRealms.length > 0 && (
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-obsidian-500">
                Realms
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {matchingRealms.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      setUniverseFocusRealm(r.id);
                      setIsSearchOpen(false);
                      setActivePage('universe');
                    }}
                    className="flex items-center justify-between rounded-xl border border-ivory-300 bg-ivory-100 px-3.5 py-2.5 text-left transition hover:border-gold-500"
                  >
                    <div>
                      <p className="font-serif text-base font-semibold text-obsidian-900">
                        {r.name}
                      </p>
                      <p className="text-[11px] text-obsidian-500">{r.subtitle}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-gold-600" />
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-obsidian-500">
              {trimmed ? 'Matching Collectibles' : 'Featured Atelier Editions'}
            </p>
            <div className="mt-2 space-y-2">
              {matchingProducts.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setSelectedProduct(p);
                    setIsSearchOpen(false);
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-ivory-300 bg-ivory-100 px-4 py-3 text-left transition hover:border-gold-500 hover:bg-ivory-200/70"
                >
                  <div>
                    <p className="font-serif text-base font-semibold text-obsidian-900">{p.name}</p>
                    <p className="text-[11px] text-obsidian-500">
                      {getRealmLabel(p.realm)} · {p.category} · {p.rarity}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-xs font-semibold text-obsidian-900">
                    {formatPrice(p.priceUsd, currency)}
                  </span>
                </button>
              ))}
              {matchingProducts.length === 0 && (
                <p className="py-3 text-xs text-obsidian-500">No matching artifacts found.</p>
              )}
            </div>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-obsidian-500">
              {trimmed ? 'Mythological Figures' : 'Key Archetypes'}
            </p>
            <div className="mt-2 space-y-2">
              {matchingCharacters.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setUniverseFocusRealm(c.realm);
                    setIsSearchOpen(false);
                    setActivePage('universe');
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-ivory-300 bg-ivory-100 px-4 py-3 text-left transition hover:border-gold-500"
                >
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-4 w-4 text-gold-600" />
                    <div>
                      <p className="font-serif text-base font-semibold text-obsidian-900">
                        {c.name}
                      </p>
                      <p className="text-[11px] text-obsidian-500">
                        {c.epithet} · {c.sacredRelic}
                      </p>
                    </div>
                  </div>
                  <BookOpen className="h-4 w-4 text-obsidian-400" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
