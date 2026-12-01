import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Crown,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { ArtifactArt } from '../components/ArtifactArt';
import { ProductCard } from '../components/ProductCard';
import { useApp } from '../context/AppContext';
import { CHARACTERS, REALMS } from '../data/characters';
import { PRODUCTS } from '../data/products';
import { formatPrice } from '../utils/format';

export const HomePage: React.FC = () => {
  const {
    setActivePage,
    setSelectedProduct,
    setStoreFocusRealm,
    setUniverseFocusRealm,
    currency,
    addToCart,
    vaultShards,
  } = useApp();

  const flagshipProduct =
    PRODUCTS.find((p) => p.id === 'prod-kali-monolith') ?? PRODUCTS[0];
  const featuredTriad = PRODUCTS.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="bg-parchment-grain">
      {/* Editorial Hero */}
      <section className="relative overflow-hidden border-b border-ivory-300 bg-ivory-50">
        <div className="bg-gold-grid pointer-events-none absolute inset-0 opacity-60" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-ivory-100 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-600">
              <Crown className="h-3.5 w-3.5" />
              Cycle II · Sovereign Bronze &amp; Lacquer Collection
            </div>

            <h1 className="mt-6 font-display text-5xl leading-[1.03] tracking-tight text-obsidian-900 sm:text-6xl lg:text-7xl">
              Sculpted Myth. <br />
              <span className="italic text-burgundy-800">Living Cosmology.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-obsidian-700 sm:text-lg">
              LOKA crafts numbered museum-grade sculptures, kinetic astrolabes, and wax-sealed
              reliquaries anchored to the Five Lokas—each piece paired with verifiable Vault
              provenance and original mythic lore.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => {
                  setStoreFocusRealm('all');
                  setActivePage('store');
                }}
                className="inline-flex items-center gap-2 rounded-full bg-obsidian-900 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory-50 shadow-editorial transition hover:bg-burgundy-800"
              >
                Explore Atelier Store
                <ArrowRight className="h-4 w-4 text-gold-400" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setUniverseFocusRealm('all');
                  setActivePage('universe');
                }}
                className="inline-flex items-center gap-2 rounded-full border border-obsidian-900/30 bg-ivory-100 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-obsidian-900 transition hover:border-obsidian-900 hover:bg-ivory-200"
              >
                <Compass className="h-4 w-4 text-burgundy-800" />
                Enter Five Lokas
              </button>
            </div>

            {/* Museum Metrics */}
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-ivory-300 pt-7">
              <div>
                <p className="font-mono text-2xl font-bold text-obsidian-900">108</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-obsidian-500">
                  Flagship Edition Cap
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-obsidian-900">5 Realms</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-obsidian-500">
                  Interlinked Lore Atlas
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-obsidian-900">24k + Wax</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-obsidian-500">
                  Signed Provenance
                </p>
              </div>
            </div>
          </div>

          {/* Right Flagship Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-gold-500/40 bg-obsidian-900 p-5 shadow-elevated sm:p-6">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-gold-400">
                <span>Flagship Vault Drop</span>
                <span className="font-mono">{flagshipProduct.remaining} / {flagshipProduct.editionSize} Left</span>
              </div>

              <div
                onClick={() => setSelectedProduct(flagshipProduct)}
                className="mt-4 aspect-[4/4.3] cursor-pointer overflow-hidden rounded-2xl border border-gold-500/25"
              >
                <ArtifactArt motif={flagshipProduct.motif} realm={flagshipProduct.realm} />
              </div>

              <div className="mt-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-ivory-300/70">
                    {flagshipProduct.scale}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-ivory-50">
                    {flagshipProduct.name}
                  </h2>
                  <p className="mt-1 font-mono text-lg font-semibold text-gold-400">
                    {formatPrice(flagshipProduct.priceUsd, currency)}
                  </p>
                </div>

                <div className="flex shrink-0 flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => addToCart(flagshipProduct.id, 1)}
                    className="rounded-full bg-burgundy-800 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory-50 transition hover:bg-burgundy-700"
                  >
                    Acquire
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(flagshipProduct)}
                    className="text-center text-[11px] uppercase tracking-wider text-ivory-300 underline-offset-4 hover:text-gold-400 hover:underline"
                  >
                    Inspect Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Spotlight Triad */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-burgundy-800">
              Curated Gallery
            </p>
            <h2 className="mt-1 font-serif text-4xl font-semibold text-obsidian-900">
              Sovereign Editions in Focus
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setStoreFocusRealm('all');
              setActivePage('store');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian-900 transition hover:text-burgundy-800"
          >
            View All {PRODUCTS.length} Editions
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {featuredTriad.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Five Lokas Realm Navigator */}
      <section className="border-y border-ivory-300 bg-obsidian-900 py-16 text-ivory-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-400">
                The Living Universe
              </p>
              <h2 className="mt-1 font-serif text-4xl font-semibold text-ivory-50">
                Five Realms of Provenance
              </h2>
              <p className="mt-2 max-w-xl text-sm text-ivory-300/80">
                Every collectible emerges from a specific stratum of Loka. Choose a realm to read
                its deity chronicles or browse its sculpted artifacts.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setUniverseFocusRealm('all');
                setActivePage('universe');
              }}
              className="inline-flex items-center gap-2 rounded-full border border-gold-400/50 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-400 transition hover:bg-gold-400 hover:text-obsidian-900"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Open Full Atlas
            </button>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {REALMS.map((realm) => {
              const realmCharCount = CHARACTERS.filter((c) => c.realm === realm.id).length;
              const realmProdCount = PRODUCTS.filter((p) => p.realm === realm.id).length;
              return (
                <div
                  key={realm.id}
                  className="flex flex-col justify-between rounded-2xl border border-obsidian-700 bg-obsidian-800/75 p-5 transition hover:border-gold-400/60"
                >
                  <div>
                    <span
                      className="inline-block h-2.5 w-10 rounded-full"
                      style={{ backgroundColor: realm.paletteAccent }}
                    />
                    <p className="mt-4 text-[10px] uppercase tracking-[0.16em] text-gold-400">
                      {realm.sanskritTitle}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-ivory-50">
                      {realm.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ivory-300/80">
                      {realm.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-obsidian-700 pt-4">
                    <p className="font-mono text-[10px] text-obsidian-400">
                      {realmCharCount} Figures · {realmProdCount} Artifacts
                    </p>
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setUniverseFocusRealm(realm.id);
                          setActivePage('universe');
                        }}
                        className="flex-1 rounded-lg border border-obsidian-700 bg-obsidian-900 py-1.5 text-[11px] font-medium text-ivory-100 transition hover:border-gold-400"
                      >
                        Lore
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setStoreFocusRealm(realm.id);
                          setActivePage('store');
                        }}
                        className="flex-1 rounded-lg bg-gold-500/20 py-1.5 text-[11px] font-medium text-gold-400 transition hover:bg-gold-500 hover:text-obsidian-900"
                      >
                        Shop
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dual Interactive Pillars: Mystery Reliquary & Guild Hall */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Mystery Reliquary Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-gold-500/40 bg-ivory-50 p-8 shadow-editorial">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-burgundy-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy-800">
                <Sparkles className="h-3.5 w-3.5" />
                Mystery Reliquary · {vaultShards} Shards Ready
              </div>
              <h3 className="mt-4 font-serif text-3xl font-semibold text-obsidian-900">
                Unseal Blind Reliquary Caskets &amp; Solve Oracle Ciphers
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-obsidian-600">
                Decode riddles drawn from the Five Lokas to earn Vault Shards, then break the wax
                seal on Cycle I &amp; II Mystery Caskets to mint rare miniature artifacts directly
                into your collection.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setActivePage('mystery')}
                className="inline-flex items-center gap-2 rounded-full bg-burgundy-800 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory-50 transition hover:bg-burgundy-900"
              >
                Enter Mystery Reliquary
                <ArrowRight className="h-4 w-4 text-gold-400" />
              </button>
              <button
                type="button"
                onClick={() => setActivePage('collection')}
                className="inline-flex items-center gap-2 rounded-full border border-ivory-300 bg-ivory-100 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian-800 hover:border-obsidian-900"
              >
                <ShieldCheck className="h-4 w-4 text-gold-600" />
                Inspect Vault
              </button>
            </div>
          </div>

          {/* Guild Hall Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-ivory-300 bg-ivory-50 p-8 shadow-editorial">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-gold-200/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian-900">
                <Users className="h-3.5 w-3.5 text-gold-600" />
                Collectors Guild Hall
              </div>
              <h3 className="mt-4 font-serif text-3xl font-semibold text-obsidian-900">
                Share Shelf Displays, Lore Theories &amp; Vote on Cycle III
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-obsidian-600">
                Join fellow patrons showcasing custom lighting setups, debating astronomical ciphers,
                and casting Council votes to decide which mythological relic enters production next.
              </p>
            </div>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => setActivePage('community')}
                className="inline-flex items-center gap-2 rounded-full bg-obsidian-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory-50 transition hover:bg-burgundy-800"
              >
                Visit the Guild Hall
                <ArrowRight className="h-4 w-4 text-gold-400" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
