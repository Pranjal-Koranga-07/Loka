import React from 'react';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import { formatPrice, getRarityStyles, getRealmLabel } from '../utils/format';
import { ArtifactArt } from './ArtifactArt';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { currency, wishlist, toggleWishlist, addToCart, setSelectedProduct } = useApp();
  const isWishlisted = wishlist.includes(product.id);
  const rarityStyle = getRarityStyles(product.rarity);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-ivory-300 bg-ivory-50 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/60 hover:shadow-elevated">
      {/* Artwork Stage */}
      <div
        onClick={() => setSelectedProduct(product)}
        className="relative aspect-[4/4.3] cursor-pointer overflow-hidden bg-obsidian-900"
      >
        <ArtifactArt
          motif={product.motif}
          realm={product.realm}
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />

        {/* Top Badges */}
        <div className="absolute left-3.5 right-3.5 top-3.5 flex items-start justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${rarityStyle.badge}`}
          >
            {product.rarity}
          </span>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label={isWishlisted ? 'Remove from watchlist' : 'Add to watchlist'}
            className={`flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-sm transition ${
              isWishlisted
                ? 'border-burgundy-700 bg-burgundy-800 text-ivory-50'
                : 'border-ivory-200/30 bg-obsidian-900/65 text-ivory-100 hover:bg-obsidian-900'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Hover Quick Inspect Pill */}
        <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/50 bg-obsidian-900/90 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-wider text-ivory-50">
            <Eye className="h-3.5 w-3.5 text-gold-400" />
            Inspect Piece
          </span>
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-obsidian-500">
          <span>{getRealmLabel(product.realm)}</span>
          <span className="font-mono text-[10px]">
            {product.remaining}/{product.editionSize} left
          </span>
        </div>

        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="mt-1.5 text-left"
        >
          <h3 className="font-serif text-xl font-semibold leading-snug text-obsidian-900 transition group-hover:text-burgundy-800">
            {product.name}
          </h3>
        </button>

        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-obsidian-500">
          {product.subtitle}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-ivory-300/80 pt-4">
          <div>
            <span className="block font-mono text-base font-semibold text-obsidian-900">
              {formatPrice(product.priceUsd, currency)}
            </span>
            <span className="block text-[10px] uppercase tracking-wider text-obsidian-400">
              {product.status}
            </span>
          </div>

          <button
            type="button"
            onClick={() => addToCart(product.id, 1)}
            className="inline-flex items-center gap-1.5 rounded-full bg-obsidian-900 px-4 py-2 text-xs font-medium text-ivory-50 transition hover:bg-burgundy-800"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-gold-400" />
            Acquire
          </button>
        </div>
      </div>
    </article>
  );
};
