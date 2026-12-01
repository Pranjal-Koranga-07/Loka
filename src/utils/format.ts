import { CurrencyCode, RarityTier, RealmId } from '../types';

const USD_TO_INR_RATE = 84;

export function formatPrice(priceUsd: number, currency: CurrencyCode): string {
  if (currency === 'INR') {
    const inr = Math.round(priceUsd * USD_TO_INR_RATE);
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(inr);
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(priceUsd);
}

export function formatEditionNumber(serial: number, total: number): string {
  const padLen = Math.max(3, String(total).length);
  return `#${String(serial).padStart(padLen, '0')} / ${total}`;
}

export function formatShortDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function generateCertificateHash(seed: string): string {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const hex = (hash >>> 0).toString(16).toUpperCase().padStart(8, '0');
  return `LOKA-${hex.slice(0, 4)}-${hex.slice(4, 8)}`;
}

export function getRarityStyles(rarity: RarityTier): {
  badge: string;
  border: string;
  accentText: string;
} {
  switch (rarity) {
    case 'Mythic':
      return {
        badge: 'bg-burgundy-800 text-ivory-50 border border-gold-400/60',
        border: 'border-burgundy-800/40',
        accentText: 'text-burgundy-800',
      };
    case 'Sovereign':
      return {
        badge: 'bg-obsidian-900 text-gold-400 border border-gold-500/50',
        border: 'border-gold-500/50',
        accentText: 'text-gold-600',
      };
    case 'Relic':
      return {
        badge: 'bg-gold-200/70 text-obsidian-900 border border-gold-500/40',
        border: 'border-gold-400/40',
        accentText: 'text-gold-600',
      };
    case 'Initiate':
    default:
      return {
        badge: 'bg-ivory-200 text-obsidian-800 border border-obsidian-400/30',
        border: 'border-ivory-300',
        accentText: 'text-obsidian-700',
      };
  }
}

export function getRealmLabel(realm: RealmId): string {
  switch (realm) {
    case 'suryavansha':
      return 'Suryavansha';
    case 'patala':
      return 'Patala Abyss';
    case 'devaloka':
      return 'Devaloka Spire';
    case 'vanavasa':
      return 'Vanavasa Grove';
    case 'kailasa':
      return 'Kailasa Monolith';
  }
}
