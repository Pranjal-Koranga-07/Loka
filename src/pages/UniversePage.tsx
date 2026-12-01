import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Compass, MapPin, Sparkles } from 'lucide-react';
import { ArtifactArt } from '../components/ArtifactArt';
import { useApp } from '../context/AppContext';
import { CHARACTERS, REALMS } from '../data/characters';
import { PRODUCTS } from '../data/products';
import { formatPrice, getRealmLabel } from '../utils/format';

export const UniversePage: React.FC = () => {
  const {
    universeFocusRealm,
    setUniverseFocusRealm,
    setSelectedProduct,
    setStoreFocusRealm,
    setActivePage,
    currency,
  } = useApp();

  const [selectedCharId, setSelectedCharId] = useState<string>(CHARACTERS[0].id);

  const visibleCharacters = useMemo(() => {
    if (universeFocusRealm === 'all') return CHARACTERS;
    return CHARACTERS.filter((c) => c.realm === universeFocusRealm);
  }, [universeFocusRealm]);

  const activeCharacter =
    visibleCharacters.find((c) => c.id === selectedCharId) ?? visibleCharacters[0] ?? CHARACTERS[0];

  const activeRealmInfo =
    REALMS.find((r) => r.id === (universeFocusRealm === 'all' ? activeCharacter.realm : universeFocusRealm)) ??
    REALMS[0];

  const linkedProducts = PRODUCTS.filter((p) =>
    activeCharacter.linkedProductIds.includes(p.id)
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Page Title */}
      <div className="border-b border-ivory-300 pb-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-burgundy-800">
          Cosmological Codex
        </p>
        <h1 className="mt-2 font-display text-5xl text-obsidian-900">
          The Living Universe of LOKA
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-obsidian-600">
          Traverse the five metaphysical strata—from the solar observatories of Suryavansha to the
          basalt jewel-vaults of Patala—and inspect the archetypes linked to each physical edition.
        </p>
      </div>

      {/* Interactive Realm Selector Bar */}
      <div className="mt-8 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => setUniverseFocusRealm('all')}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
            universeFocusRealm === 'all'
              ? 'bg-obsidian-900 text-ivory-50 shadow-card'
              : 'border border-ivory-300 bg-ivory-50 text-obsidian-700 hover:border-gold-500'
          }`}
        >
          <Compass className="h-3.5 w-3.5 text-gold-400" />
          All Five Lokas
        </button>

        {REALMS.map((realm) => (
          <button
            key={realm.id}
            type="button"
            onClick={() => setUniverseFocusRealm(realm.id)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
              universeFocusRealm === realm.id
                ? 'bg-obsidian-900 text-ivory-50 shadow-card'
                : 'border border-ivory-300 bg-ivory-50 text-obsidian-700 hover:border-gold-500'
            }`}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: realm.paletteAccent }}
            />
            {realm.name}
          </button>
        ))}
      </div>

      {/* Active Realm Dossier Banner */}
      <div className="mt-8 rounded-3xl border border-gold-500/40 bg-obsidian-900 p-6 text-ivory-100 shadow-editorial sm:p-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
              {activeRealmInfo.sanskritTitle}
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-ivory-50 sm:text-4xl">
              {activeRealmInfo.name} — {activeRealmInfo.subtitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ivory-300/90">
              {activeRealmInfo.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-ivory-300">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-gold-400" />
                Medium: {activeRealmInfo.element}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-gold-400" />
                Landmark: {activeRealmInfo.landmark}
              </span>
            </div>
          </div>

          <div className="flex lg:col-span-4 lg:justify-end">
            <button
              type="button"
              onClick={() => {
                setStoreFocusRealm(activeRealmInfo.id);
                setActivePage('store');
              }}
              className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian-900 transition hover:bg-gold-400"
            >
              Shop {activeRealmInfo.name} Relics
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Character Roster + Active Lore Chronicle */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Left Roster List */}
        <div className="space-y-3 lg:col-span-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-obsidian-500">
            Catalogued Archetypes ({visibleCharacters.length})
          </p>

          {visibleCharacters.map((char) => {
            const isSelected = char.id === activeCharacter.id;
            return (
              <button
                key={char.id}
                type="button"
                onClick={() => setSelectedCharId(char.id)}
                className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${
                  isSelected
                    ? 'border-gold-500 bg-obsidian-900 text-ivory-50 shadow-card'
                    : 'border-ivory-300 bg-ivory-50 text-obsidian-900 hover:border-gold-500/60'
                }`}
              >
                <div className="h-16 w-14 shrink-0 overflow-hidden rounded-xl bg-obsidian-800">
                  <ArtifactArt motif={char.motif} realm={char.realm} />
                </div>
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-[10px] uppercase tracking-[0.16em] ${
                      isSelected ? 'text-gold-400' : 'text-obsidian-500'
                    }`}
                  >
                    {getRealmLabel(char.realm)} · {char.archetype}
                  </p>
                  <h3 className="truncate font-serif text-xl font-semibold">{char.name}</h3>
                  <p
                    className={`truncate text-xs ${
                      isSelected ? 'text-ivory-300/80' : 'text-obsidian-500'
                    }`}
                  >
                    {char.epithet}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Detailed Chronicle */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-ivory-300 bg-ivory-50 p-6 shadow-editorial sm:p-8">
            <div className="grid gap-6 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <div className="aspect-[4/4.5] overflow-hidden rounded-2xl border border-gold-500/30 bg-obsidian-900">
                  <ArtifactArt motif={activeCharacter.motif} realm={activeCharacter.realm} />
                </div>
              </div>

              <div className="flex flex-col justify-between sm:col-span-7">
                <div>
                  <span className="inline-flex rounded-full bg-burgundy-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-burgundy-800">
                    {activeCharacter.alignment} Alignment
                  </span>
                  <h2 className="mt-3 font-serif text-3xl font-semibold text-obsidian-900">
                    {activeCharacter.name}
                  </h2>
                  <p className="text-sm font-medium text-gold-600">{activeCharacter.epithet}</p>

                  <blockquote className="mt-4 border-l-2 border-gold-500 pl-3.5 font-serif text-base italic text-obsidian-700">
                    “{activeCharacter.quote}”
                  </blockquote>

                  <p className="mt-4 text-xs leading-relaxed text-obsidian-700">
                    {activeCharacter.summary}
                  </p>
                </div>

                {/* Resonance Bars */}
                <div className="mt-5 space-y-2 border-t border-ivory-300 pt-4">
                  {[
                    { label: 'Dominion', value: activeCharacter.stats.dominion },
                    { label: 'Arcana', value: activeCharacter.stats.arcana },
                    { label: 'Resonance', value: activeCharacter.stats.resonance },
                  ].map((stat) => (
                    <div key={stat.label} className="flex items-center gap-3 text-[11px]">
                      <span className="w-20 font-medium uppercase tracking-wider text-obsidian-500">
                        {stat.label}
                      </span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ivory-200">
                        <div
                          className="h-full rounded-full bg-burgundy-800"
                          style={{ width: `${stat.value}%` }}
                        />
                      </div>
                      <span className="w-7 text-right font-mono font-semibold text-obsidian-900">
                        {stat.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Extended Lore Chronicle */}
            <div className="mt-6 rounded-2xl border border-ivory-300 bg-ivory-100 p-5">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian-600">
                <BookOpen className="h-3.5 w-3.5 text-gold-600" />
                Sacred Relic: {activeCharacter.sacredRelic}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-obsidian-700">
                {activeCharacter.loreChronicle}
              </p>
            </div>

            {/* Linked Physical Editions */}
            {linkedProducts.length > 0 && (
              <div className="mt-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-obsidian-500">
                  Manifested Physical Collectibles
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {linkedProducts.map((prod) => (
                    <button
                      key={prod.id}
                      type="button"
                      onClick={() => setSelectedProduct(prod)}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-ivory-300 bg-ivory-100 p-3.5 text-left transition hover:border-gold-500"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-serif text-base font-semibold text-obsidian-900">
                          {prod.name}
                        </p>
                        <p className="text-[11px] text-obsidian-500">
                          {prod.rarity} · {prod.remaining}/{prod.editionSize} left
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-xs font-semibold text-burgundy-800">
                        {formatPrice(prod.priceUsd, currency)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
