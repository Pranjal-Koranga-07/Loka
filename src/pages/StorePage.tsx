import React, { useMemo, useState } from 'react';
import { Filter, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useApp } from '../context/AppContext';
import { REALMS } from '../data/characters';
import { PRODUCTS } from '../data/products';
import { ProductCategory, RarityTier, RealmId } from '../types';

const CATEGORIES: ('All' | ProductCategory)[] = [
  'All',
  'Sculpture',
  'Wearable Relic',
  'Blind Reliquary',
  'Codex & Print',
];

const RARITIES: ('All' | RarityTier)[] = ['All', 'Mythic', 'Sovereign', 'Relic', 'Initiate'];

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'scarcity';

export const StorePage: React.FC = () => {
  const { storeFocusRealm, setStoreFocusRealm } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>('All');
  const [selectedRarity, setSelectedRarity] = useState<'All' | RarityTier>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const base = PRODUCTS.filter((p) => {
      if (storeFocusRealm !== 'all' && p.realm !== storeFocusRealm) return false;
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (selectedRarity !== 'All' && p.rarity !== selectedRarity) return false;
      return true;
    });

    return [...base].sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceUsd - b.priceUsd;
      if (sortBy === 'price-desc') return b.priceUsd - a.priceUsd;
      if (sortBy === 'scarcity') return a.remaining / a.editionSize - b.remaining / b.editionSize;
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  }, [storeFocusRealm, selectedCategory, selectedRarity, sortBy]);

  const resetFilters = () => {
    setStoreFocusRealm('all');
    setSelectedCategory('All');
    setSelectedRarity('All');
    setSortBy('featured');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-ivory-300 pb-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy-800">
          The Loka Atelier
        </p>
        <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-display text-5xl text-obsidian-900">Collectible Editions</h1>
            <p className="mt-2 max-w-2xl text-sm text-obsidian-600">
              Limited-run bronze sculptures, kinetic instruments, wearable signets, and archival
              codices—each numbered and backed by insured global crate shipping.
            </p>
          </div>
          <p className="font-mono text-xs text-obsidian-500">
            Showing {filteredProducts.length} of {PRODUCTS.length} catalogued editions
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mt-8 space-y-5 rounded-3xl border border-ivory-300 bg-ivory-50 p-5 shadow-card">
        {/* Realm Tabs */}
        <div>
          <div className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-obsidian-500">
            <Filter className="h-3.5 w-3.5 text-gold-600" />
            Filter by Realm
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setStoreFocusRealm('all')}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                storeFocusRealm === 'all'
                  ? 'bg-obsidian-900 text-ivory-50'
                  : 'border border-ivory-300 bg-ivory-100 text-obsidian-700 hover:border-gold-500'
              }`}
            >
              All Realms
            </button>
            {REALMS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setStoreFocusRealm(r.id as RealmId)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  storeFocusRealm === r.id
                    ? 'bg-obsidian-900 text-ivory-50'
                    : 'border border-ivory-300 bg-ivory-100 text-obsidian-700 hover:border-gold-500'
                }`}
              >
                {r.name}
              </button>
            ))}
          </div>
        </div>

        {/* Category + Rarity + Sort */}
        <div className="flex flex-col justify-between gap-4 border-t border-ivory-300/80 pt-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                  selectedCategory === cat
                    ? 'bg-burgundy-800 text-ivory-50'
                    : 'bg-ivory-100 text-obsidian-700 hover:bg-ivory-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <SlidersHorizontal className="h-3.5 w-3.5 text-obsidian-500" />
              <select
                aria-label="Filter by rarity"
                value={selectedRarity}
                onChange={(e) => setSelectedRarity(e.target.value as 'All' | RarityTier)}
                className="rounded-xl border border-ivory-300 bg-ivory-100 px-3 py-1.5 text-xs text-obsidian-900 focus:border-gold-500 focus:outline-none"
              >
                {RARITIES.map((r) => (
                  <option key={r} value={r}>
                    {r === 'All' ? 'All Rarities' : `${r} Tier`}
                  </option>
                ))}
              </select>
            </div>

            <select
              aria-label="Sort editions"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-xl border border-ivory-300 bg-ivory-100 px-3 py-1.5 text-xs text-obsidian-900 focus:border-gold-500 focus:outline-none"
            >
              <option value="featured">Sort: Curated Spotlight</option>
              <option value="scarcity">Sort: Lowest Remaining</option>
              <option value="price-desc">Sort: Price High → Low</option>
              <option value="price-asc">Sort: Price Low → High</option>
            </select>

            {(storeFocusRealm !== 'all' ||
              selectedCategory !== 'All' ||
              selectedRarity !== 'All') && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-xs font-medium text-burgundy-800 hover:underline"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-ivory-300 bg-ivory-50 p-12 text-center">
          <h2 className="font-serif text-3xl text-obsidian-900">
            No editions match this exact combination
          </h2>
          <p className="mt-2 text-sm text-obsidian-600">
            Reset filters to view all sculptures, wearables, and codices across the Five Lokas.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-full bg-obsidian-900 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory-50"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
