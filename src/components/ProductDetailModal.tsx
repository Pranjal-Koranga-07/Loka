import React, { useState } from 'react';
import {
  Check,
  Heart,
  Layers,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  SunMedium,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CHARACTERS } from '../data/characters';
import { formatPrice, getRarityStyles, getRealmLabel } from '../utils/format';
import { ArtifactArt } from './ArtifactArt';

export const ProductDetailModal: React.FC = () => {
  const {
    selectedProduct,
    setSelectedProduct,
    currency,
    wishlist,
    toggleWishlist,
    addToCart,
    setIsCartOpen,
    setActivePage,
    setUniverseFocusRealm,
  } = useApp();

  const [artLighting, setArtLighting] = useState<'gallery' | 'light'>('gallery');

  if (!selectedProduct) return null;

  const isWishlisted = wishlist.includes(selectedProduct.id);
  const rarityStyle = getRarityStyles(selectedProduct.rarity);
  const linkedCharacter = CHARACTERS.find((c) => c.id === selectedProduct.characterId);

  const handleAcquireNow = () => {
    addToCart(selectedProduct.id, 1);
    setSelectedProduct(null);
    setIsCartOpen(true);
  };

  const handleVisitLore = () => {
    setUniverseFocusRealm(selectedProduct.realm);
    setSelectedProduct(null);
    setActivePage('universe');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian-900/75 p-4 backdrop-blur-sm"
      onClick={() => setSelectedProduct(null)}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-gold-500/40 bg-ivory-50 shadow-elevated"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setSelectedProduct(null)}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-ivory-300 bg-ivory-50/90 text-obsidian-900 transition hover:bg-obsidian-900 hover:text-ivory-50"
          aria-label="Close inspection"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid lg:grid-cols-12">
          {/* Left Visual Showcase */}
          <div className="flex flex-col justify-between bg-obsidian-900 p-6 lg:col-span-5 lg:p-8">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold-400">
                {selectedProduct.sku}
              </span>
              <button
                type="button"
                onClick={() =>
                  setArtLighting((prev) => (prev === 'gallery' ? 'light' : 'gallery'))
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-obsidian-800 px-3 py-1 text-[11px] text-ivory-200 transition hover:border-gold-400"
              >
                <SunMedium className="h-3.5 w-3.5 text-gold-400" />
                {artLighting === 'gallery' ? 'Gallery Dark' : 'Ivory Study'}
              </button>
            </div>

            <div className="my-6 aspect-[4/4.4] overflow-hidden rounded-2xl border border-gold-500/30">
              <ArtifactArt
                motif={selectedProduct.motif}
                realm={selectedProduct.realm}
                variant={artLighting}
              />
            </div>

            <div className="rounded-xl border border-obsidian-700 bg-obsidian-800/80 p-4 text-xs text-ivory-300">
              <p className="font-semibold uppercase tracking-[0.16em] text-gold-400">
                Lore Provenance
              </p>
              <p className="mt-1.5 italic leading-relaxed text-ivory-200/90">
                “{selectedProduct.loreExcerpt}”
              </p>
              {linkedCharacter && (
                <button
                  type="button"
                  onClick={handleVisitLore}
                  className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-gold-400 underline-offset-4 hover:underline"
                >
                  <Sparkles className="h-3 w-3" />
                  Read {linkedCharacter.name} Archive
                </button>
              )}
            </div>
          </div>

          {/* Right Specifications & Purchase */}
          <div className="p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${rarityStyle.badge}`}
              >
                {selectedProduct.rarity}
              </span>
              <span className="rounded-full border border-ivory-300 bg-ivory-100 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-obsidian-700">
                {getRealmLabel(selectedProduct.realm)}
              </span>
              <span className="rounded-full border border-ivory-300 bg-ivory-100 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-obsidian-700">
                {selectedProduct.category}
              </span>
            </div>

            <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-obsidian-900 sm:text-4xl">
              {selectedProduct.name}
            </h2>
            <p className="mt-1 text-sm text-obsidian-500">{selectedProduct.subtitle}</p>

            <div className="mt-5 flex flex-wrap items-baseline justify-between gap-4 border-y border-ivory-300 py-4">
              <div>
                <span className="font-mono text-2xl font-bold text-obsidian-900">
                  {formatPrice(selectedProduct.priceUsd, currency)}
                </span>
                <span className="ml-2 text-xs text-obsidian-500">
                  · {selectedProduct.releaseWindow}
                </span>
              </div>
              <div className="text-right font-mono text-xs text-burgundy-800">
                Edition: {selectedProduct.remaining} of {selectedProduct.editionSize} remaining
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-obsidian-700">
              {selectedProduct.description}
            </p>

            {/* Technical Specs Grid */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-ivory-300 bg-ivory-100 p-3.5">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-obsidian-500">
                  <Ruler className="h-3.5 w-3.5 text-gold-600" />
                  Dimensions &amp; Mass
                </div>
                <p className="mt-1 font-mono text-xs text-obsidian-900">
                  {selectedProduct.dimensions} · {selectedProduct.weight}
                </p>
              </div>
              <div className="rounded-xl border border-ivory-300 bg-ivory-100 p-3.5">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-obsidian-500">
                  <Layers className="h-3.5 w-3.5 text-gold-600" />
                  Primary Mediums
                </div>
                <p className="mt-1 text-xs text-obsidian-900">
                  {selectedProduct.materials.join(', ')}
                </p>
              </div>
            </div>

            {/* Craftsmanship Notes */}
            <div className="mt-6">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian-500">
                Atelier Craftsmanship
              </h3>
              <ul className="mt-2.5 space-y-2">
                {selectedProduct.craftNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-obsidian-800">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleAcquireNow}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-burgundy-800 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory-50 shadow-card transition hover:bg-burgundy-900"
              >
                <ShoppingBag className="h-4 w-4 text-gold-400" />
                Acquire Now
              </button>

              <button
                type="button"
                onClick={() => addToCart(selectedProduct.id, 1)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-obsidian-900 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian-900 transition hover:bg-obsidian-900 hover:text-ivory-50"
              >
                Add to Bag
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(selectedProduct.id)}
                className={`flex h-11 w-11 items-center justify-center rounded-full border transition ${
                  isWishlisted
                    ? 'border-burgundy-800 bg-burgundy-100 text-burgundy-800'
                    : 'border-ivory-300 bg-ivory-100 text-obsidian-800 hover:border-obsidian-900'
                }`}
                aria-label="Toggle watchlist"
              >
                <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <div className="mt-5 flex items-center gap-2 text-[11px] text-obsidian-500">
              <ShieldCheck className="h-4 w-4 text-gold-600" />
              <span>
                Acquiring this edition automatically mints a serial Certificate of Authenticity in
                your Loka Vault.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
