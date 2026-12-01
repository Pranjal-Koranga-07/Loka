import React, { useState } from 'react';
import {
  CheckCircle2,
  Eye,
  HelpCircle,
  KeyRound,
  LockOpen,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { ArtifactArt } from '../components/ArtifactArt';
import { PullOutcome, useApp } from '../context/AppContext';
import { MYSTERY_CASKETS, MYSTERY_RELIC_POOL, ORACLE_CIPHERS } from '../data/mystery';
import { PRODUCTS } from '../data/products';
import { getRarityStyles, getRealmLabel } from '../utils/format';

export const MysteryPage: React.FC = () => {
  const {
    vaultShards,
    pityCounter,
    solvedCipherIds,
    openMysteryCasket,
    submitCipherAnswer,
    setSelectedProduct,
    setActivePage,
  } = useApp();

  const [selectedCasketId, setSelectedCasketId] = useState<string>(MYSTERY_CASKETS[0].id);
  const [isUnsealing, setIsUnsealing] = useState(false);
  const [recentPulls, setRecentPulls] = useState<PullOutcome[] | null>(null);

  const [cipherInputs, setCipherInputs] = useState<Record<string, string>>({});
  const [cipherFeedback, setCipherFeedback] = useState<
    Record<string, { correct: boolean; message: string }>
  >({});
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});

  const activeCasket =
    MYSTERY_CASKETS.find((c) => c.id === selectedCasketId) ?? MYSTERY_CASKETS[0];

  const handleUnseal = (count: 1 | 3) => {
    setIsUnsealing(true);
    window.setTimeout(() => {
      const outcomes = openMysteryCasket(activeCasket.id, count);
      if (outcomes) {
        setRecentPulls(outcomes);
      }
      setIsUnsealing(false);
    }, 550);
  };

  const handleCipherSubmit = (cipherId: string, e: React.FormEvent) => {
    e.preventDefault();
    const answer = cipherInputs[cipherId] ?? '';
    const result = submitCipherAnswer(cipherId, answer);
    setCipherFeedback((prev) => ({ ...prev, [cipherId]: result }));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-ivory-300 pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy-800">
            Blind Reliquary &amp; Oracle Trials
          </p>
          <h1 className="mt-2 font-display text-5xl text-obsidian-900">
            The Mystery Reliquary
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-obsidian-600">
            Spend Vault Shards to unseal blind-box artifacts and mint numbered miniature editions
            straight into your Personal Vault. Guaranteed Sovereign or Mythic resonance every 6
            unsealings.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="rounded-2xl border border-gold-500/40 bg-obsidian-900 px-5 py-3 text-ivory-50">
            <span className="block text-[10px] uppercase tracking-[0.18em] text-gold-400">
              Available Balance
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-2xl font-bold">
              <Sparkles className="h-4 w-4 text-gold-400" />
              {vaultShards} Shards
            </span>
          </div>
          <div className="rounded-2xl border border-ivory-300 bg-ivory-50 px-5 py-3">
            <span className="block text-[10px] uppercase tracking-[0.18em] text-obsidian-500">
              Sovereign Resonance
            </span>
            <span className="font-mono text-2xl font-bold text-burgundy-800">
              {pityCounter} / 6
            </span>
          </div>
        </div>
      </div>

      {/* Casket Selector & Ritual Stage */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Casket Choices */}
        <div className="space-y-4 lg:col-span-5">
          {MYSTERY_CASKETS.map((casket) => {
            const isSelected = casket.id === activeCasket.id;
            return (
              <button
                key={casket.id}
                type="button"
                onClick={() => setSelectedCasketId(casket.id)}
                className={`w-full rounded-3xl border p-5 text-left transition ${
                  isSelected
                    ? 'border-gold-500 bg-obsidian-900 text-ivory-50 shadow-elevated'
                    : 'border-ivory-300 bg-ivory-50 text-obsidian-900 hover:border-gold-500/60'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p
                      className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${
                        isSelected ? 'text-gold-400' : 'text-burgundy-800'
                      }`}
                    >
                      {casket.subtitle}
                    </p>
                    <h2 className="mt-1 font-serif text-2xl font-semibold">{casket.name}</h2>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-xs font-semibold ${
                      isSelected
                        ? 'bg-gold-500 text-obsidian-900'
                        : 'bg-ivory-200 text-obsidian-900'
                    }`}
                  >
                    {casket.shardCost} Shards
                  </span>
                </div>

                <p
                  className={`mt-2 text-xs leading-relaxed ${
                    isSelected ? 'text-ivory-300/85' : 'text-obsidian-600'
                  }`}
                >
                  {casket.description}
                </p>

                {/* Odds Table */}
                <div className="mt-4 grid grid-cols-4 gap-2 border-t border-gold-500/20 pt-3">
                  {casket.odds.map((o) => (
                    <div key={o.rarity} className="text-center">
                      <span className="block font-mono text-xs font-bold">
                        {o.chancePercent}%
                      </span>
                      <span
                        className={`block text-[10px] uppercase ${
                          isSelected ? 'text-ivory-300/70' : 'text-obsidian-500'
                        }`}
                      >
                        {o.rarity}
                      </span>
                    </div>
                  ))}
                </div>
              </button>
            );
          })}

          {/* Pool Preview */}
          <div className="rounded-3xl border border-ivory-300 bg-ivory-50 p-5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian-500">
              Relic Pool ({MYSTERY_RELIC_POOL.length} Catalogued)
            </h3>
            <div className="mt-3 max-h-56 space-y-2 overflow-y-auto pr-1">
              {MYSTERY_RELIC_POOL.map((drop) => {
                const style = getRarityStyles(drop.rarity);
                return (
                  <div
                    key={drop.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-ivory-300 bg-ivory-100 px-3 py-2 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-obsidian-900">{drop.name}</p>
                      <p className="text-[10px] text-obsidian-500">{getRealmLabel(drop.realm)}</p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase ${style.badge}`}
                    >
                      {drop.rarity}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Ritual Unsealing Chamber */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-gold-500/40 bg-obsidian-900 p-6 text-ivory-100 shadow-elevated sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
                Ritual Chamber · {activeCasket.name}
              </span>
              <span className="font-mono text-xs text-ivory-300">
                Guaranteed Sovereign+ in {Math.max(1, 6 - pityCounter)} pull(s)
              </span>
            </div>

            {recentPulls ? (
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-3xl text-ivory-50">Seal Broken — Unveiled Relics</h3>
                  <button
                    type="button"
                    onClick={() => setActivePage('collection')}
                    className="text-xs font-semibold uppercase tracking-wider text-gold-400 hover:underline"
                  >
                    View in Vault →
                  </button>
                </div>

                <div
                  className={`mt-5 grid gap-4 ${
                    recentPulls.length === 1 ? 'sm:grid-cols-1' : 'sm:grid-cols-3'
                  }`}
                >
                  {recentPulls.map((outcome, idx) => {
                    const style = getRarityStyles(outcome.drop.rarity);
                    const linkedProduct = PRODUCTS.find(
                      (p) => p.id === outcome.drop.linkedProductId
                    );
                    return (
                      <div
                        key={`${outcome.drop.id}-${idx}`}
                        className="flex flex-col rounded-2xl border border-gold-500/40 bg-obsidian-800 p-4"
                      >
                        <div className="aspect-[4/4] overflow-hidden rounded-xl border border-gold-500/25">
                          <ArtifactArt
                            motif={outcome.drop.motif}
                            realm={outcome.drop.realm}
                          />
                        </div>
                        <div className="mt-3 flex items-center justify-between gap-2">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase ${style.badge}`}
                          >
                            {outcome.drop.rarity}
                          </span>
                          <span className="font-mono text-[10px] text-gold-400">
                            {outcome.serialNumber}
                          </span>
                        </div>
                        <h4 className="mt-2 font-serif text-xl font-semibold text-ivory-50">
                          {outcome.drop.name}
                        </h4>
                        <p className="mt-1 text-xs text-ivory-300/80">
                          {outcome.drop.description}
                        </p>
                        {outcome.bonusShards > 0 && (
                          <p className="mt-2 font-mono text-[11px] text-gold-400">
                            Duplicate resonance: +{outcome.bonusShards} Shards refunded
                          </p>
                        )}
                        {linkedProduct && (
                          <button
                            type="button"
                            onClick={() => setSelectedProduct(linkedProduct)}
                            className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium text-gold-400 hover:underline"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            Inspect Full-Scale Edition
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="my-6 flex flex-col items-center justify-center rounded-2xl border border-obsidian-700 bg-obsidian-800/60 p-8 text-center">
                <div
                  className={`h-56 w-48 overflow-hidden rounded-2xl border border-gold-500/40 transition-transform duration-500 ${
                    isUnsealing ? 'scale-105 animate-pulse' : 'animate-float-slow'
                  }`}
                >
                  <ArtifactArt
                    motif={activeCasket.motif}
                    realm={activeCasket.id === 'casket-sovereign' ? 'patala' : 'vanavasa'}
                  />
                </div>
                <p className="mt-5 max-w-md text-xs leading-relaxed text-ivory-300">
                  {isUnsealing
                    ? 'Breaking obsidian wax seal and registering serial provenance...'
                    : 'Choose 1× Single Seal or 3× Triad Unsealing. Every relic pulled is minted with a unique serial certificate inside your Vault.'}
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                disabled={isUnsealing}
                onClick={() => handleUnseal(1)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-obsidian-900 transition hover:bg-gold-400 disabled:opacity-60"
              >
                <LockOpen className="h-4 w-4" />
                Unseal 1× ({activeCasket.shardCost} Shards)
              </button>

              <button
                type="button"
                disabled={isUnsealing}
                onClick={() => handleUnseal(3)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-gold-400/60 bg-burgundy-800 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-ivory-50 transition hover:bg-burgundy-700 disabled:opacity-60"
              >
                <Sparkles className="h-4 w-4 text-gold-400" />
                Unseal 3× Triad ({activeCasket.shardCost * 3} Shards)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Oracle Cipher Trials */}
      <section className="mt-16">
        <div className="flex flex-col justify-between gap-4 border-b border-ivory-300 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-burgundy-800">
              Earn Free Vault Shards
            </p>
            <h2 className="mt-1 font-serif text-4xl font-semibold text-obsidian-900">
              Oracle Cipher Trials
            </h2>
          </div>
          <p className="font-mono text-xs text-obsidian-500">
            {solvedCipherIds.length} of {ORACLE_CIPHERS.length} Seals Broken
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {ORACLE_CIPHERS.map((cipher) => {
            const isSolved = solvedCipherIds.includes(cipher.id);
            const feedback = cipherFeedback[cipher.id];
            const hintOpen = Boolean(revealedHints[cipher.id]);

            return (
              <div
                key={cipher.id}
                className={`flex flex-col justify-between rounded-3xl border p-6 shadow-card ${
                  isSolved
                    ? 'border-gold-500/60 bg-ivory-50'
                    : 'border-ivory-300 bg-ivory-50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-obsidian-500">
                      {getRealmLabel(cipher.realm)}
                    </span>
                    <span className="rounded-full bg-gold-200/70 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-obsidian-900">
                      +{cipher.rewardShards} Shards
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-2xl font-semibold text-obsidian-900">
                    {cipher.title}
                  </h3>

                  <p className="mt-3 text-xs leading-relaxed text-obsidian-700">
                    “{cipher.riddle}”
                  </p>

                  {!isSolved && (
                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedHints((prev) => ({
                            ...prev,
                            [cipher.id]: !prev[cipher.id],
                          }))
                        }
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-burgundy-800 hover:underline"
                      >
                        <HelpCircle className="h-3.5 w-3.5" />
                        {hintOpen ? 'Hide Oracle Hint' : 'Reveal Oracle Hint'}
                      </button>
                      {hintOpen && (
                        <p className="mt-2 rounded-xl border border-ivory-300 bg-ivory-100 p-3 text-[11px] text-obsidian-600">
                          {cipher.hint}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {isSolved ? (
                  <div className="mt-5 rounded-2xl border border-gold-500/40 bg-ivory-100 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-burgundy-800">
                      <CheckCircle2 className="h-4 w-4 text-gold-600" />
                      Seal Unlocked
                    </div>
                    <p className="mt-1.5 text-xs italic leading-relaxed text-obsidian-700">
                      {cipher.unlockedLore}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={(e) => handleCipherSubmit(cipher.id, e)} className="mt-5">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        required
                        value={cipherInputs[cipher.id] ?? ''}
                        onChange={(e) =>
                          setCipherInputs((prev) => ({
                            ...prev,
                            [cipher.id]: e.target.value,
                          }))
                        }
                        placeholder="Speak the answer..."
                        className="w-full rounded-xl border border-ivory-300 bg-ivory-100 px-3.5 py-2 text-xs text-obsidian-900 focus:border-gold-500 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-obsidian-900 px-4 py-2 text-xs font-semibold text-ivory-50 transition hover:bg-burgundy-800"
                      >
                        <KeyRound className="h-3.5 w-3.5 text-gold-400" />
                        Unlock
                      </button>
                    </div>
                    {feedback && !feedback.correct && (
                      <p className="mt-2 text-[11px] text-burgundy-800">{feedback.message}</p>
                    )}
                  </form>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <div className="mt-10 flex items-center gap-2 text-xs text-obsidian-500">
        <ShieldCheck className="h-4 w-4 text-gold-600" />
        <span>
          Every mystery pull is recorded with a verifiable certificate hash inside your Personal
          Vault.
        </span>
      </div>
    </div>
  );
};
