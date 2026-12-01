import React, { useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/products';
import { OrderRecord } from '../types';
import { formatPrice, getRealmLabel } from '../utils/format';
import { ArtifactArt } from './ArtifactArt';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    cartSubtotalUsd,
    currency,
    updateCartQuantity,
    removeFromCart,
    checkoutCart,
    setActivePage,
  } = useApp();

  const [promoCode, setPromoCode] = useState('');
  const [recentOrder, setRecentOrder] = useState<OrderRecord | null>(null);

  if (!isCartOpen) return null;

  const normalizedPromo = promoCode.trim().toUpperCase();
  const promoRate =
    normalizedPromo === 'LOKA10'
      ? 0.1
      : normalizedPromo === 'ORACLE'
      ? 0.15
      : normalizedPromo === 'MERU20'
      ? 0.2
      : 0;
  const discountUsd = Math.round(cartSubtotalUsd * promoRate);
  const finalTotalUsd = Math.max(0, cartSubtotalUsd - discountUsd);

  const handleCheckout = () => {
    const order = checkoutCart(promoCode);
    if (order) {
      setRecentOrder(order);
      setPromoCode('');
    }
  };

  const handleClose = () => {
    setRecentOrder(null);
    setIsCartOpen(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-obsidian-900/65 backdrop-blur-sm"
      onClick={handleClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-gold-500/30 bg-ivory-50 shadow-elevated"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-ivory-300 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-burgundy-800" />
            <div>
              <h2 className="font-serif text-2xl font-semibold text-obsidian-900">
                Acquisition Bag
              </h2>
              <p className="text-[11px] uppercase tracking-[0.16em] text-obsidian-500">
                Insured Museum Crate Dispatch
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory-300 text-obsidian-700 transition hover:bg-obsidian-900 hover:text-ivory-50"
            aria-label="Close bag"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {recentOrder ? (
            <div className="rounded-2xl border border-gold-500/50 bg-ivory-100 p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-burgundy-800 text-gold-400">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-gold-600">
                {recentOrder.orderId}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-obsidian-900">
                Vault Certificates Minted
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-obsidian-600">
                Your editions have been reserved and added to your Personal Vault along with bonus
                Vault Shards.
              </p>
              <div className="mt-5 space-y-2 rounded-xl border border-ivory-300 bg-ivory-50 p-3 text-left text-xs">
                {recentOrder.items.map((item) => (
                  <div key={item.productId} className="flex justify-between gap-2">
                    <span className="font-medium text-obsidian-900">
                      {item.quantity}× {item.name}
                    </span>
                    <span className="font-mono text-obsidian-700">
                      {formatPrice(item.unitPriceUsd * item.quantity, currency)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between border-t border-ivory-300 pt-2 font-semibold text-obsidian-900">
                  <span>Total Settled</span>
                  <span className="font-mono">{formatPrice(recentOrder.totalUsd, currency)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  handleClose();
                  setActivePage('collection');
                }}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-obsidian-900 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory-50 transition hover:bg-burgundy-800"
              >
                <Sparkles className="h-3.5 w-3.5 text-gold-400" />
                Inspect Certificates in Vault
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-ivory-300 bg-ivory-100 text-obsidian-400">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-serif text-2xl text-obsidian-900">Your bag is empty</h3>
              <p className="mt-1 max-w-xs text-xs text-obsidian-500">
                Explore limited-edition bronzes, wearable seals, and illuminated codices in the
                Atelier.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleClose();
                  setActivePage('store');
                }}
                className="mt-5 rounded-full bg-obsidian-900 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory-50"
              >
                Browse Atelier
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => {
                const product = PRODUCTS.find((p) => p.id === item.productId);
                if (!product) return null;
                return (
                  <div
                    key={item.productId}
                    className="flex gap-4 rounded-2xl border border-ivory-300 bg-ivory-100 p-3.5"
                  >
                    <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-obsidian-900">
                      <ArtifactArt motif={product.motif} realm={product.realm} />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.16em] text-obsidian-500">
                            {getRealmLabel(product.realm)}
                          </p>
                          <h4 className="font-serif text-base font-semibold leading-snug text-obsidian-900">
                            {product.name}
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          className="text-obsidian-400 transition hover:text-burgundy-800"
                          aria-label={`Remove ${product.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="inline-flex items-center rounded-full border border-ivory-300 bg-ivory-50">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(product.id, item.quantity - 1)}
                            className="px-2.5 py-1 text-obsidian-700 hover:text-obsidian-900"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-2 font-mono text-xs font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(product.id, item.quantity + 1)}
                            className="px-2.5 py-1 text-obsidian-700 hover:text-obsidian-900"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="font-mono text-sm font-semibold text-obsidian-900">
                          {formatPrice(product.priceUsd * item.quantity, currency)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Checkout */}
        {cart.length > 0 && !recentOrder && (
          <div className="border-t border-ivory-300 bg-ivory-100 px-6 py-5">
            <div className="mb-4">
              <label className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-obsidian-500">
                Patron Sigil Code (Try LOKA10 or ORACLE)
              </label>
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Enter sigil code..."
                className="mt-1.5 w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2 font-mono text-xs uppercase text-obsidian-900 focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5 text-xs text-obsidian-700">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono">{formatPrice(cartSubtotalUsd, currency)}</span>
              </div>
              {discountUsd > 0 && (
                <div className="flex justify-between text-burgundy-800">
                  <span>Sigil Discount ({normalizedPromo})</span>
                  <span className="font-mono">-{formatPrice(discountUsd, currency)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Archival Crate Shipping</span>
                <span className="font-mono text-gold-600">Complimentary</span>
              </div>
              <div className="flex justify-between border-t border-ivory-300 pt-2 text-sm font-semibold text-obsidian-900">
                <span>Total</span>
                <span className="font-mono text-base">{formatPrice(finalTotalUsd, currency)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-burgundy-800 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory-50 shadow-card transition hover:bg-burgundy-900"
            >
              <ShieldCheck className="h-4 w-4 text-gold-400" />
              Complete Acquisition
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
