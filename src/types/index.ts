export type PageId =
  | 'home'
  | 'store'
  | 'universe'
  | 'collection'
  | 'mystery'
  | 'community';

export type CurrencyCode = 'USD' | 'INR';

export type RealmId =
  | 'suryavansha'
  | 'patala'
  | 'devaloka'
  | 'vanavasa'
  | 'kailasa';

export type ProductCategory =
  | 'Sculpture'
  | 'Wearable Relic'
  | 'Blind Reliquary'
  | 'Codex & Print';

export type RarityTier = 'Initiate' | 'Relic' | 'Sovereign' | 'Mythic';

export type ArtMotif =
  | 'surya-chariot'
  | 'agni-chakra'
  | 'naga-crown'
  | 'varuna-astrolabe'
  | 'kali-trishula'
  | 'indra-vajra'
  | 'soma-chalice'
  | 'garuda-crest'
  | 'yaksha-lantern'
  | 'shiva-monolith'
  | 'maya-veil'
  | 'codex-mandala';

export interface RealmInfo {
  id: RealmId;
  name: string;
  sanskritTitle: string;
  subtitle: string;
  element: string;
  paletteAccent: string;
  description: string;
  landmark: string;
}

export interface MythCharacter {
  id: string;
  name: string;
  epithet: string;
  realm: RealmId;
  archetype: string;
  alignment: 'Solar' | 'Abyssal' | 'Astral' | 'Sylvan' | 'Glacial';
  motif: ArtMotif;
  sacredRelic: string;
  quote: string;
  summary: string;
  loreChronicle: string;
  stats: {
    dominion: number;
    arcana: number;
    resonance: number;
  };
  linkedProductIds: string[];
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  realm: RealmId;
  rarity: RarityTier;
  motif: ArtMotif;
  characterId?: string;
  priceUsd: number;
  editionSize: number;
  remaining: number;
  scale?: string;
  dimensions: string;
  materials: string[];
  weight: string;
  releaseWindow: string;
  status: 'Available' | 'Pre-Order' | 'Final Vault' | 'Sold Out';
  featured?: boolean;
  description: string;
  loreExcerpt: string;
  craftNotes: string[];
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface OwnedCollectible {
  instanceId: string;
  productId: string;
  name: string;
  realm: RealmId;
  rarity: RarityTier;
  motif: ArtMotif;
  category: ProductCategory;
  serialNumber: string;
  acquiredAt: string;
  source: 'Atelier Store' | 'Mystery Reliquary' | 'Serial Registry';
  certificateHash: string;
}

export interface OrderRecord {
  orderId: string;
  placedAt: string;
  items: {
    productId: string;
    name: string;
    quantity: number;
    unitPriceUsd: number;
  }[];
  subtotalUsd: number;
  discountUsd: number;
  totalUsd: number;
  promoCode?: string;
  status: 'Confirmed — Insured Vault Crate';
}

export interface MysteryRelicDrop {
  id: string;
  name: string;
  title: string;
  realm: RealmId;
  rarity: RarityTier;
  motif: ArtMotif;
  description: string;
  linkedProductId: string;
  shardValue: number;
}

export interface MysteryCasket {
  id: string;
  name: string;
  subtitle: string;
  shardCost: number;
  priceUsd: number;
  motif: ArtMotif;
  description: string;
  odds: {
    rarity: RarityTier;
    chancePercent: number;
  }[];
  guaranteedMinRarity?: RarityTier;
}

export interface OracleCipher {
  id: string;
  title: string;
  realm: RealmId;
  riddle: string;
  hint: string;
  acceptedAnswers: string[];
  rewardShards: number;
  unlockedLore: string;
}

export interface CommunityPost {
  id: string;
  authorName: string;
  authorHandle: string;
  authorRank: string;
  realm: RealmId;
  tag: 'Showcase' | 'Lore Theory' | 'Restoration' | 'Unboxing';
  title: string;
  excerpt: string;
  motif: ArtMotif;
  createdAt: string;
  likes: number;
  commentsCount: number;
  featuredArtifact?: string;
}

export interface CommunityPoll {
  id: string;
  question: string;
  closesIn: string;
  options: {
    id: string;
    label: string;
    realm: RealmId;
    votes: number;
  }[];
}

export interface ToastNotification {
  id: string;
  title: string;
  message?: string;
  tone?: 'gold' | 'burgundy' | 'obsidian';
}
