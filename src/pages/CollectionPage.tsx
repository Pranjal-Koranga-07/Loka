import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Heart,
  PlusCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { ArtifactArt } from '../components/ArtifactArt';
import { ProductCard } from '../components/ProductCard';
import { useApp } from '../context/AppContext';
import { REALMS } from '../data/characters';
import { PRODUCTS } from '../data/products';
import { formatShortDate, getRarityStyles, getRealmLabel } from '../utils/format';

export const CollectionPage: React.FC = () => {
  const {
    ownedCollectibles,
    wishlist,
    registerSerialCode,
    setActivePage,
    setSelectedProduct,
    vaultShards,
  } = useApp();

  const [tab, setTab] = useState<'vault' | 'watchlist' | 'register'>('vault');
  const [selectedProdId, setSelectedProdId] = useState<string>(PRODUCTS[0].id);
  const [serialInput, setSerialInput] = useState('');
  const [realmFilter, setRealmFilter] = useState<string>('all');

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  const filteredOwned = useMemo(() => {
    if (realmFilter === 'all') return ownedCollectibles;
    return ownedCollectibles.filter((o) => o.realm === realmFilter);
  }, [ownedCollectibles, realmFilter]);

  const realmCompletion = useMemo(() => {
    return REALMS.map((realm) => {
      const realmProducts = PRODUCTS.filter((p) => p.realm === realm.id);
      const ownedInRealm = new Set(
        ownedCollectibles.filter((o) => o.realm === realm.id).map((o) => o.productId)
      );
      return {
        realm,
        ownedCount: ownedInRealm.size,
        totalCount: Math.max(1, realmProducts.length),
      };
    });
  }, [ownedCollectibles]);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (registerSerialCode(selectedProdId, serialInput)) {
      setSerialInput('');
      setTab('vault');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-ivory-300 pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy-800">
            Authenticated Holdings
          </p>
          <h1 className="mt-2 font-display text-5xl text-obsidian-900">Personal Vault</h1>
          <p className="mt-2 max-w-2xl text-sm text-obsidian-600">
            Inspect your numbered collectibles, digital provenance hashes, realm set completion,
            and saved watchlist pieces.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="rounded-2xl border border-gold-500/40 bg-obsidian-900 px-5 py-3 text-ivory-50">
            <span className="block text-[10px] uppercase tracking-[0.18em] text-gold-400">
              Registered Pieces
            </span>
            <span className="font-mono text-2xl font-bold">{ownedCollectibles.length}</span>
          </div>
          <div className="rounded-2xl border border-ivory-300 bg-ivory-50 px-5 py-3 text-obsidian-900">
            <span className="block text-[10px] uppercase tracking-[0.18em] text-obsidian-500">
              Vault Shards
            </span>
            <span className="font-mono text-2xl font-bold text-burgundy-800">{vaultShards}</span>
          </div>
        </div>
      </div>

      {/* Realm Set Progress */}
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {realmCompletion.map(({ realm, ownedCount, totalCount }) => {
          const pct = Math.min(100, Math.round((ownedCount / totalCount) * 100));
          return (
            <div
              key={realm.id}
              className="rounded-2xl border border-ivory-300 bg-ivory-50 p-4 shadow-card"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-serif text-base font-semibold text-obsidian-900">
                  {realm.name}
                </span>
                <span className="font-mono text-[11px] text-obsidian-500">
                  {ownedCount}/{totalCount}
                </span>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-ivory-200">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${pct}%`, backgroundColor: realm.paletteAccent }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('vault')}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition ${
              tab === 'vault'
                ? 'bg-obsidian-900 text-ivory-50'
                : 'border border-ivory-300 bg-ivory-50 text-obsidian-700 hover:border-gold-500'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5 text-gold-400" />
            Owned Certificates ({ownedCollectibles.length})
          </button>

          <button
            type="button"
            onClick={() => setTab('watchlist')}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition ${
              tab === 'watchlist'
                ? 'bg-obsidian-900 text-ivory-50'
                : 'border border-ivory-300 bg-ivory-50 text-obsidian-700 hover:border-gold-500'
            }`}
          >
            <Heart className="h-3.5 w-3.5 text-burgundy-700" />
            Watchlist ({wishlistProducts.length})
          </button>

          <button
            type="button"
            onClick={() => setTab('register')}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition ${
              tab === 'register'
                ? 'bg-obsidian-900 text-ivory-50'
                : 'border border-ivory-300 bg-ivory-50 text-obsidian-700 hover:border-gold-500'
            }`}
          >
            <PlusCircle className="h-3.5 w-3.5 text-gold-500" />
            Register Physical Serial
          </button>
        </div>

        {tab === 'vault' && (
          <select
            aria-label="Filter owned pieces by realm"
            value={realmFilter}
            onChange={(e) => setRealmFilter(e.target.value)}
            className="rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2 text-xs text-obsidian-900 focus:border-gold-500 focus:outline-none"
          >
            <option value="all">All Realms</option>
            {REALMS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Tab Content */}
      {tab === 'vault' && (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredOwned.map((item) => {
            const rarityStyle = getRarityStyles(item.rarity);
            const linkedProd = PRODUCTS.find((p) => p.id === item.productId);
            return (
              <article
                key={item.instanceId}
                className="flex flex-col overflow-hidden rounded-3xl border border-gold-500/35 bg-ivory-50 shadow-card"
              >
                <div className="relative aspect-[4/3.6] bg-obsidian-900">
                  <ArtifactArt motif={item.motif} realm={item.realm} />
                  <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${rarityStyle.badge}`}
                    >
                      {item.rarity}
                    </span>
                    <span className="rounded-full border border-gold-400/50 bg-obsidian-900/85 px-2.5 py-0.5 font-mono text-[10px] text-gold-400">
                      {item.serialNumber}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-obsidian-500">
                    {getRealmLabel(item.realm)} · {item.source}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-obsidian-900">
                    {item.name}
                  </h3>

                  <div className="mt-4 space-y-1.5 rounded-xl border border-ivory-300 bg-ivory-100 p-3 font-mono text-[11px]">
                    <div className="flex justify-between text-obsidian-600">
                      <span>Certificate</span>
                      <span className="font-semibold text-obsidian-900">{item.certificateHash}</span>
                    </div>
                    <div className="flex justify-between text-obsidian-600">
                      <span>Recorded</span>
                      <span>{formatShortDate(item.acquiredAt)}</span>
                    </div>
                  </div>

                  {linkedProd && (
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(linkedProd)}
                      className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full border border-obsidian-900/30 py-2 text-xs font-semibold uppercase tracking-wider text-obsidian-900 transition hover:bg-obsidian-900 hover:text-ivory-50"
                    >
                      <Award className="h-3.5 w-3.5 text-gold-600" />
                      Inspect Atelier Edition
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {tab === 'watchlist' && (
        <div className="mt-8">
          {wishlistProducts.length === 0 ? (
            <div className="rounded-3xl border border-ivory-300 bg-ivory-50 p-12 text-center">
              <Heart className="mx-auto h-8 w-8 text-obsidian-400" />
              <h2 className="mt-3 font-serif text-3xl text-obsidian-900">Watchlist is empty</h2>
              <p className="mt-1 text-sm text-obsidian-600">
                Save sculptures or relics from the Atelier Store to track remaining edition counts.
              </p>
              <button
                type="button"
                onClick={() => setActivePage('store')}
                className="mt-5 rounded-full bg-obsidian-900 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory-50"
              >
                Explore Atelier Store
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {wishlistProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'register' && (
        <div className="mt-8 max-w-2xl rounded-3xl border border-gold-500/40 bg-ivory-50 p-6 shadow-editorial sm:p-8">
          <div className="flex items-center gap-2.5 text-burgundy-800">
            <Sparkles className="h-5 w-5" />
            <h2 className="font-serif text-3xl font-semibold text-obsidian-900">
              Register Physical Edition Seal
            </h2>
          </div>
          <p className="mt-2 text-sm text-obsidian-600">
            Purchased a Loka piece at a gallery pop-up or physical boutique? Enter your stamped
            plinth number below to mint a Vault Certificate and earn +60 Vault Shards.
          </p>

          <form onSubmit={handleRegister} className="mt-6 space-y-4">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian-600">
                Edition Title
              </label>
              <select
                value={selectedProdId}
                onChange={(e) => setSelectedProdId(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-ivory-300 bg-ivory-100 px-3.5 py-2.5 text-sm text-obsidian-900 focus:border-gold-500 focus:outline-none"
              >
                {PRODUCTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} (Cap: {p.editionSize})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian-600">
                Stamped Edition Number
              </label>
              <input
                type="text"
                required
                value={serialInput}
                onChange={(e) => setSerialInput(e.target.value)}
                placeholder="e.g. 047 or #047"
                className="mt-1.5 w-full rounded-xl border border-ivory-300 bg-ivory-100 px-3.5 py-2.5 font-mono text-sm text-obsidian-900 focus:border-gold-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-burgundy-800 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory-50 transition hover:bg-burgundy-900"
            >
              <CheckCircle2 className="h-4 w-4 text-gold-400" />
              Verify &amp; Mint Certificate
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
