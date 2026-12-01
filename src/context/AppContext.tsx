import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { INITIAL_COMMUNITY_POSTS, INITIAL_POLL } from '../data/community';
import { MYSTERY_CASKETS, MYSTERY_RELIC_POOL, ORACLE_CIPHERS } from '../data/mystery';
import { PRODUCTS } from '../data/products';
import {
  CartItem,
  CommunityPoll,
  CommunityPost,
  CurrencyCode,
  MysteryRelicDrop,
  OrderRecord,
  OwnedCollectible,
  PageId,
  Product,
  RarityTier,
  RealmId,
  ToastNotification,
} from '../types';
import { generateCertificateHash } from '../utils/format';

interface PersistedState {
  currency: CurrencyCode;
  cart: CartItem[];
  wishlist: string[];
  ownedCollectibles: OwnedCollectible[];
  orders: OrderRecord[];
  vaultShards: number;
  pityCounter: number;
  solvedCipherIds: string[];
  communityPosts: CommunityPost[];
  likedPostIds: string[];
  bookmarkedPostIds: string[];
  poll: CommunityPoll;
  votedOptionId: string | null;
  collectorName: string;
  collectorHandle: string;
  subscribedNewsletter: boolean;
}

const STORAGE_KEY = 'loka_collectibles_state_v1';

const DEFAULT_OWNED: OwnedCollectible[] = [
  {
    instanceId: 'seed-owned-1',
    productId: 'prod-surya-ring',
    name: 'Meridian Signet Ring',
    realm: 'suryavansha',
    rarity: 'Initiate',
    motif: 'garuda-crest',
    category: 'Wearable Relic',
    serialNumber: '#042 / 1000',
    acquiredAt: '2026-10-18T14:20:00Z',
    source: 'Atelier Store',
    certificateHash: 'LOKA-7A3F-91C2',
  },
  {
    instanceId: 'seed-owned-2',
    productId: 'prod-codex-astral',
    name: 'The Five Lokas Illuminated Codex',
    realm: 'devaloka',
    rarity: 'Relic',
    motif: 'codex-mandala',
    category: 'Codex & Print',
    serialNumber: '#118 / 800',
    acquiredAt: '2026-11-04T09:10:00Z',
    source: 'Atelier Store',
    certificateHash: 'LOKA-4E91-B08D',
  },
];

const DEFAULT_STATE: PersistedState = {
  currency: 'USD',
  cart: [{ productId: 'prod-agni-astrolabe', quantity: 1 }],
  wishlist: ['prod-kali-monolith', 'prod-yaksha-lantern'],
  ownedCollectibles: DEFAULT_OWNED,
  orders: [
    {
      orderId: 'LK-ORD-261104',
      placedAt: '2026-11-04T09:10:00Z',
      items: [
        {
          productId: 'prod-codex-astral',
          name: 'The Five Lokas Illuminated Codex',
          quantity: 1,
          unitPriceUsd: 135,
        },
      ],
      subtotalUsd: 135,
      discountUsd: 0,
      totalUsd: 135,
      status: 'Confirmed — Insured Vault Crate',
    },
  ],
  vaultShards: 320,
  pityCounter: 2,
  solvedCipherIds: [],
  communityPosts: INITIAL_COMMUNITY_POSTS,
  likedPostIds: ['post-1'],
  bookmarkedPostIds: ['post-2'],
  poll: INITIAL_POLL,
  votedOptionId: null,
  collectorName: 'Patron Archivist',
  collectorHandle: '@loka_patron',
  subscribedNewsletter: false,
};

function loadInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      poll: parsed.poll ?? DEFAULT_STATE.poll,
      communityPosts: parsed.communityPosts ?? DEFAULT_STATE.communityPosts,
      ownedCollectibles: parsed.ownedCollectibles ?? DEFAULT_STATE.ownedCollectibles,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export interface PullOutcome {
  drop: MysteryRelicDrop;
  serialNumber: string;
  isNewToVault: boolean;
  bonusShards: number;
}

interface AppContextValue {
  activePage: PageId;
  setActivePage: (page: PageId) => void;
  universeFocusRealm: RealmId | 'all';
  setUniverseFocusRealm: (realm: RealmId | 'all') => void;
  storeFocusRealm: RealmId | 'all';
  setStoreFocusRealm: (realm: RealmId | 'all') => void;
  currency: CurrencyCode;
  toggleCurrency: () => void;
  cart: CartItem[];
  cartCount: number;
  cartSubtotalUsd: number;
  addToCart: (productId: string, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  checkoutCart: (promoCode?: string) => OrderRecord | null;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  ownedCollectibles: OwnedCollectible[];
  orders: OrderRecord[];
  registerSerialCode: (productId: string, serialInput: string) => boolean;
  vaultShards: number;
  pityCounter: number;
  solvedCipherIds: string[];
  openMysteryCasket: (casketId: string, count: 1 | 3) => PullOutcome[] | null;
  submitCipherAnswer: (cipherId: string, answer: string) => {
    correct: boolean;
    message: string;
  };
  communityPosts: CommunityPost[];
  likedPostIds: string[];
  bookmarkedPostIds: string[];
  toggleLikePost: (postId: string) => void;
  toggleBookmarkPost: (postId: string) => void;
  publishCommunityPost: (input: {
    title: string;
    excerpt: string;
    realm: RealmId;
    tag: CommunityPost['tag'];
    featuredArtifact?: string;
  }) => void;
  poll: CommunityPoll;
  votedOptionId: string | null;
  voteOnPoll: (optionId: string) => void;
  collectorName: string;
  collectorHandle: string;
  updateCollectorProfile: (name: string, handle: string) => void;
  subscribedNewsletter: boolean;
  subscribeNewsletter: (email: string) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isProfileOpen: boolean;
  setIsProfileOpen: (open: boolean) => void;
  toasts: ToastNotification[];
  notify: (title: string, message?: string, tone?: ToastNotification['tone']) => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const PROMO_CODES: Record<string, number> = {
  LOKA10: 0.1,
  ORACLE: 0.15,
  MERU20: 0.2,
};

function pickRarity(
  odds: { rarity: RarityTier; chancePercent: number }[],
  forceHighRarity: boolean
): RarityTier {
  if (forceHighRarity) {
    return Math.random() < 0.28 ? 'Mythic' : 'Sovereign';
  }
  const roll = Math.random() * 100;
  let cumulative = 0;
  for (const entry of odds) {
    cumulative += entry.chancePercent;
    if (roll <= cumulative) {
      return entry.rarity;
    }
  }
  return odds[odds.length - 1]?.rarity ?? 'Relic';
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [activePage, setActivePageState] = useState<PageId>('home');
  const [universeFocusRealm, setUniverseFocusRealm] = useState<RealmId | 'all'>('all');
  const [storeFocusRealm, setStoreFocusRealm] = useState<RealmId | 'all'>('all');

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [state]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (title: string, message?: string, tone: ToastNotification['tone'] = 'obsidian') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, message, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    },
    []
  );

  const setActivePage = useCallback((page: PageId) => {
    setActivePageState(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Global keyboard shortcut Cmd/Ctrl + K for Search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setSelectedProduct(null);
        setIsCartOpen(false);
        setIsProfileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleCurrency = useCallback(() => {
    setState((prev) => {
      const next: CurrencyCode = prev.currency === 'USD' ? 'INR' : 'USD';
      return { ...prev, currency: next };
    });
  }, []);

  const addToCart = useCallback(
    (productId: string, quantity = 1) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return;

      setState((prev) => {
        const existing = prev.cart.find((item) => item.productId === productId);
        const nextCart = existing
          ? prev.cart.map((item) =>
              item.productId === productId
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          : [...prev.cart, { productId, quantity }];
        return { ...prev, cart: nextCart };
      });
      notify('Added to Acquisition Bag', product.name, 'gold');
    },
    [notify]
  );

  const removeFromCart = useCallback((productId: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((item) => item.productId !== productId),
    }));
  }, []);

  const updateCartQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setState((prev) => ({
        ...prev,
        cart: prev.cart.filter((item) => item.productId !== productId),
      }));
      return;
    }
    setState((prev) => ({
      ...prev,
      cart: prev.cart.map((item) =>
        item.productId === productId ? { ...item, quantity } : item
      ),
    }));
  }, []);

  const clearCart = useCallback(() => {
    setState((prev) => ({ ...prev, cart: [] }));
  }, []);

  const cartCount = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.quantity, 0),
    [state.cart]
  );

  const cartSubtotalUsd = useMemo(
    () =>
      state.cart.reduce((sum, item) => {
        const prod = PRODUCTS.find((p) => p.id === item.productId);
        return sum + (prod ? prod.priceUsd * item.quantity : 0);
      }, 0),
    [state.cart]
  );

  const checkoutCart = useCallback(
    (promoCode?: string): OrderRecord | null => {
      if (state.cart.length === 0) return null;

      const normalizedCode = promoCode?.trim().toUpperCase();
      const discountRate = normalizedCode ? PROMO_CODES[normalizedCode] ?? 0 : 0;

      const lineItems = state.cart
        .map((ci) => {
          const prod = PRODUCTS.find((p) => p.id === ci.productId);
          if (!prod) return null;
          return {
            product: prod,
            quantity: ci.quantity,
          };
        })
        .filter((x): x is { product: Product; quantity: number } => x !== null);

      const subtotalUsd = lineItems.reduce(
        (sum, li) => sum + li.product.priceUsd * li.quantity,
        0
      );
      const discountUsd = Math.round(subtotalUsd * discountRate);
      const totalUsd = Math.max(0, subtotalUsd - discountUsd);
      const nowIso = new Date().toISOString();
      const orderId = `LK-ORD-${Math.floor(100000 + Math.random() * 899999)}`;

      const newlyOwned: OwnedCollectible[] = [];
      for (const li of lineItems) {
        for (let q = 0; q < li.quantity; q += 1) {
          const serialNum = Math.max(
            1,
            li.product.editionSize - li.product.remaining + q + 1
          );
          const serialString = `#${String(serialNum).padStart(3, '0')} / ${li.product.editionSize}`;
          newlyOwned.push({
            instanceId: `${orderId}-${li.product.id}-${q}`,
            productId: li.product.id,
            name: li.product.name,
            realm: li.product.realm,
            rarity: li.product.rarity,
            motif: li.product.motif,
            category: li.product.category,
            serialNumber: serialString,
            acquiredAt: nowIso,
            source: 'Atelier Store',
            certificateHash: generateCertificateHash(`${orderId}:${li.product.sku}:${q}`),
          });
        }
      }

      const bonusShards = Math.max(40, Math.round(totalUsd * 0.2));
      const newOrder: OrderRecord = {
        orderId,
        placedAt: nowIso,
        items: lineItems.map((li) => ({
          productId: li.product.id,
          name: li.product.name,
          quantity: li.quantity,
          unitPriceUsd: li.product.priceUsd,
        })),
        subtotalUsd,
        discountUsd,
        totalUsd,
        promoCode: discountRate > 0 ? normalizedCode : undefined,
        status: 'Confirmed — Insured Vault Crate',
      };

      setState((prev) => ({
        ...prev,
        cart: [],
        orders: [newOrder, ...prev.orders],
        ownedCollectibles: [...newlyOwned, ...prev.ownedCollectibles],
        vaultShards: prev.vaultShards + bonusShards,
      }));

      notify(
        'Acquisition Confirmed',
        `Order ${orderId} minted ${newlyOwned.length} certificate(s) + ${bonusShards} Vault Shards.`,
        'burgundy'
      );
      return newOrder;
    },
    [state.cart, notify]
  );

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setState((prev) => {
        const exists = prev.wishlist.includes(productId);
        const nextWishlist = exists
          ? prev.wishlist.filter((id) => id !== productId)
          : [...prev.wishlist, productId];
        return { ...prev, wishlist: nextWishlist };
      });
      if (product) {
        const wasWishlisted = state.wishlist.includes(productId);
        notify(
          wasWishlisted ? 'Removed from Watchlist' : 'Saved to Watchlist',
          product.name,
          'obsidian'
        );
      }
    },
    [state.wishlist, notify]
  );

  const registerSerialCode = useCallback(
    (productId: string, serialInput: string): boolean => {
      const product = PRODUCTS.find((p) => p.id === productId);
      const cleaned = serialInput.trim();
      if (!product || !cleaned) return false;

      const numericMatch = cleaned.match(/\d+/);
      const parsedNum = numericMatch ? parseInt(numericMatch[0], 10) : 1;
      const bounded = Math.min(Math.max(parsedNum, 1), product.editionSize);
      const formattedSerial = `#${String(bounded).padStart(3, '0')} / ${product.editionSize}`;
      const nowIso = new Date().toISOString();

      const item: OwnedCollectible = {
        instanceId: `reg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        productId: product.id,
        name: product.name,
        realm: product.realm,
        rarity: product.rarity,
        motif: product.motif,
        category: product.category,
        serialNumber: formattedSerial,
        acquiredAt: nowIso,
        source: 'Serial Registry',
        certificateHash: generateCertificateHash(`${product.sku}:${formattedSerial}:${nowIso}`),
      };

      setState((prev) => ({
        ...prev,
        ownedCollectibles: [item, ...prev.ownedCollectibles],
        vaultShards: prev.vaultShards + 60,
      }));
      notify('Physical Edition Registered', `${product.name} (${formattedSerial}) +60 Shards`, 'gold');
      return true;
    },
    [notify]
  );

  const openMysteryCasket = useCallback(
    (casketId: string, count: 1 | 3): PullOutcome[] | null => {
      const casket = MYSTERY_CASKETS.find((c) => c.id === casketId);
      if (!casket) return null;
      const totalCost = casket.shardCost * count;
      if (state.vaultShards < totalCost) {
        notify(
          'Insufficient Vault Shards',
          `Need ${totalCost} Shards. Solve an Oracle Cipher below to earn more!`,
          'burgundy'
        );
        return null;
      }

      const outcomes: PullOutcome[] = [];
      let nextPity = state.pityCounter;
      let refundedShards = 0;
      const newlyMinted: OwnedCollectible[] = [];
      const existingIds = new Set(state.ownedCollectibles.map((o) => o.productId));

      for (let i = 0; i < count; i += 1) {
        nextPity += 1;
        const hitPity = nextPity >= 6;
        const rarity = pickRarity(casket.odds, hitPity);
        if (rarity === 'Sovereign' || rarity === 'Mythic') {
          nextPity = 0;
        }

        const poolForRarity = MYSTERY_RELIC_POOL.filter((d) => d.rarity === rarity);
        const candidates = poolForRarity.length > 0 ? poolForRarity : MYSTERY_RELIC_POOL;
        const drop = candidates[Math.floor(Math.random() * candidates.length)];

        const isNewToVault = !existingIds.has(drop.linkedProductId);
        existingIds.add(drop.linkedProductId);
        const bonusShards = isNewToVault ? 0 : Math.round(drop.shardValue * 0.45);
        refundedShards += bonusShards;

        const serialNum = Math.floor(1 + Math.random() * 500);
        const serialNumber = `#${String(serialNum).padStart(3, '0')} / 500`;
        const nowIso = new Date().toISOString();

        newlyMinted.push({
          instanceId: `mys-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
          productId: drop.linkedProductId,
          name: drop.name,
          realm: drop.realm,
          rarity: drop.rarity,
          motif: drop.motif,
          category: 'Blind Reliquary',
          serialNumber,
          acquiredAt: nowIso,
          source: 'Mystery Reliquary',
          certificateHash: generateCertificateHash(`${drop.id}:${serialNumber}:${nowIso}`),
        });

        outcomes.push({
          drop,
          serialNumber,
          isNewToVault,
          bonusShards,
        });
      }

      setState((prev) => ({
        ...prev,
        vaultShards: prev.vaultShards - totalCost + refundedShards,
        pityCounter: nextPity,
        ownedCollectibles: [...newlyMinted, ...prev.ownedCollectibles],
      }));

      return outcomes;
    },
    [state.vaultShards, state.pityCounter, state.ownedCollectibles, notify]
  );

  const submitCipherAnswer = useCallback(
    (cipherId: string, answer: string) => {
      const cipher = ORACLE_CIPHERS.find((c) => c.id === cipherId);
      if (!cipher) {
        return { correct: false, message: 'Unknown trial.' };
      }
      if (state.solvedCipherIds.includes(cipherId)) {
        return { correct: true, message: 'This Oracle seal is already unlocked.' };
      }
      const normalized = answer.trim().toLowerCase();
      const matched = cipher.acceptedAnswers.some((accepted) =>
        normalized.includes(accepted.toLowerCase())
      );
      if (!matched) {
        return {
          correct: false,
          message: 'The seal stays silent. Consult the hint or Living Universe archive.',
        };
      }

      setState((prev) => ({
        ...prev,
        solvedCipherIds: [...prev.solvedCipherIds, cipherId],
        vaultShards: prev.vaultShards + cipher.rewardShards,
      }));
      notify(
        'Oracle Cipher Solved',
        `+${cipher.rewardShards} Vault Shards credited to your seal.`,
        'gold'
      );
      return {
        correct: true,
        message: `Seal broken! +${cipher.rewardShards} Vault Shards granted.`,
      };
    },
    [state.solvedCipherIds, notify]
  );

  const toggleLikePost = useCallback((postId: string) => {
    setState((prev) => {
      const liked = prev.likedPostIds.includes(postId);
      return {
        ...prev,
        likedPostIds: liked
          ? prev.likedPostIds.filter((id) => id !== postId)
          : [...prev.likedPostIds, postId],
        communityPosts: prev.communityPosts.map((p) =>
          p.id === postId ? { ...p, likes: p.likes + (liked ? -1 : 1) } : p
        ),
      };
    });
  }, []);

  const toggleBookmarkPost = useCallback((postId: string) => {
    setState((prev) => {
      const saved = prev.bookmarkedPostIds.includes(postId);
      return {
        ...prev,
        bookmarkedPostIds: saved
          ? prev.bookmarkedPostIds.filter((id) => id !== postId)
          : [...prev.bookmarkedPostIds, postId],
      };
    });
  }, []);

  const publishCommunityPost = useCallback(
    (input: {
      title: string;
      excerpt: string;
      realm: RealmId;
      tag: CommunityPost['tag'];
      featuredArtifact?: string;
    }) => {
      const motifByRealm: Record<RealmId, CommunityPost['motif']> = {
        suryavansha: 'surya-chariot',
        patala: 'naga-crown',
        devaloka: 'indra-vajra',
        vanavasa: 'yaksha-lantern',
        kailasa: 'shiva-monolith',
      };

      const newPost: CommunityPost = {
        id: `post-${Date.now()}`,
        authorName: state.collectorName,
        authorHandle: state.collectorHandle,
        authorRank: state.ownedCollectibles.length >= 4 ? 'Sovereign Patron' : 'Initiate Archivist',
        realm: input.realm,
        tag: input.tag,
        title: input.title.trim(),
        excerpt: input.excerpt.trim(),
        motif: motifByRealm[input.realm],
        createdAt: new Date().toISOString(),
        likes: 1,
        commentsCount: 0,
        featuredArtifact: input.featuredArtifact || undefined,
      };

      setState((prev) => ({
        ...prev,
        communityPosts: [newPost, ...prev.communityPosts],
        likedPostIds: [newPost.id, ...prev.likedPostIds],
        vaultShards: prev.vaultShards + 25,
      }));
      notify('Dispatch Published', 'Shared to the Guild Hall (+25 Vault Shards).', 'gold');
    },
    [state.collectorName, state.collectorHandle, state.ownedCollectibles.length, notify]
  );

  const voteOnPoll = useCallback(
    (optionId: string) => {
      if (state.votedOptionId) return;
      setState((prev) => ({
        ...prev,
        votedOptionId: optionId,
        poll: {
          ...prev.poll,
          options: prev.poll.options.map((o) =>
            o.id === optionId ? { ...o, votes: o.votes + 1 } : o
          ),
        },
        vaultShards: prev.vaultShards + 20,
      }));
      notify('Guild Vote Recorded', '+20 Vault Shards awarded for council participation.', 'gold');
    },
    [state.votedOptionId, notify]
  );

  const updateCollectorProfile = useCallback(
    (name: string, handle: string) => {
      setState((prev) => ({
        ...prev,
        collectorName: name.trim() || prev.collectorName,
        collectorHandle: handle.trim().startsWith('@')
          ? handle.trim()
          : `@${handle.trim() || 'loka_patron'}`,
      }));
      notify('Collector Passport Updated', undefined, 'obsidian');
    },
    [notify]
  );

  const subscribeNewsletter = useCallback(
    (email: string) => {
      if (!email.includes('@')) return;
      setState((prev) => ({ ...prev, subscribedNewsletter: true }));
      notify(
        'Dispatch Subscription Active',
        `Priority drop alerts will be sent to ${email}.`,
        'gold'
      );
    },
    [notify]
  );

  const value: AppContextValue = {
    activePage,
    setActivePage,
    universeFocusRealm,
    setUniverseFocusRealm,
    storeFocusRealm,
    setStoreFocusRealm,
    currency: state.currency,
    toggleCurrency,
    cart: state.cart,
    cartCount,
    cartSubtotalUsd,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    checkoutCart,
    wishlist: state.wishlist,
    toggleWishlist,
    ownedCollectibles: state.ownedCollectibles,
    orders: state.orders,
    registerSerialCode,
    vaultShards: state.vaultShards,
    pityCounter: state.pityCounter,
    solvedCipherIds: state.solvedCipherIds,
    openMysteryCasket,
    submitCipherAnswer,
    communityPosts: state.communityPosts,
    likedPostIds: state.likedPostIds,
    bookmarkedPostIds: state.bookmarkedPostIds,
    toggleLikePost,
    toggleBookmarkPost,
    publishCommunityPost,
    poll: state.poll,
    votedOptionId: state.votedOptionId,
    voteOnPoll,
    collectorName: state.collectorName,
    collectorHandle: state.collectorHandle,
    updateCollectorProfile,
    subscribedNewsletter: state.subscribedNewsletter,
    subscribeNewsletter,
    selectedProduct,
    setSelectedProduct,
    isCartOpen,
    setIsCartOpen,
    isSearchOpen,
    setIsSearchOpen,
    isProfileOpen,
    setIsProfileOpen,
    toasts,
    notify,
    dismissToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
}
