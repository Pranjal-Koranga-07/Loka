import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { REALMS } from '../data/characters';
import { RealmId } from '../types';

export const Footer: React.FC = () => {
  const {
    setActivePage,
    setStoreFocusRealm,
    setUniverseFocusRealm,
    subscribedNewsletter,
    subscribeNewsletter,
  } = useApp();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    subscribeNewsletter(email.trim());
    setEmail('');
  };

  const jumpToRealmStore = (realm: RealmId) => {
    setStoreFocusRealm(realm);
    setActivePage('store');
  };

  const jumpToRealmLore = (realm: RealmId) => {
    setUniverseFocusRealm(realm);
    setActivePage('universe');
  };

  return (
    <footer className="mt-24 border-t border-gold-500/30 bg-obsidian-900 text-ivory-200">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/50 bg-obsidian-800 text-gold-400">
                <Compass className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-2xl tracking-[0.16em] text-ivory-50">LOKA</p>
                <p className="text-[10px] uppercase tracking-[0.24em] text-gold-400">
                  Mythological Collectibles &amp; Living Universe
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory-300/80">
              Museum-grade mythological sculptures, wearable talismans, and illuminated codices—each
              numbered, wax-sealed, and paired with an eternal Vault provenance certificate.
            </p>
            <div className="mt-6 flex items-center gap-2.5 text-xs text-gold-400">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>Every edition stamped, insured, and verifiable in the Collector Vault</span>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-4">
            <div>
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
                The Atelier
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory-300/85">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setStoreFocusRealm('all');
                      setActivePage('store');
                    }}
                    className="transition hover:text-gold-400"
                  >
                    All Collectibles
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePage('mystery')}
                    className="transition hover:text-gold-400"
                  >
                    Mystery Reliquary
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePage('collection')}
                    className="transition hover:text-gold-400"
                  >
                    Personal Vault
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePage('community')}
                    className="transition hover:text-gold-400"
                  >
                    Guild Hall
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
                Five Lokas
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory-300/85">
                {REALMS.map((realm) => (
                  <li key={realm.id}>
                    <button
                      type="button"
                      onClick={() => jumpToRealmLore(realm.id)}
                      className="transition hover:text-gold-400"
                    >
                      {realm.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
                Realm Drops
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory-300/85">
                {REALMS.slice(0, 4).map((realm) => (
                  <li key={realm.id}>
                    <button
                      type="button"
                      onClick={() => jumpToRealmStore(realm.id)}
                      className="transition hover:text-gold-400"
                    >
                      {realm.name} Editions
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter Dispatch */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-obsidian-700 bg-obsidian-800/70 p-6">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
                Archival Dispatch
              </p>
              <h4 className="mt-2 font-serif text-2xl text-ivory-50">
                Receive priority allocation alerts before public vault drops.
              </h4>

              {subscribedNewsletter ? (
                <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-gold-500/40 bg-obsidian-900/80 px-4 py-3 text-sm text-gold-400">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Your seal is enrolled for Cycle III Sovereign releases.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="archivist@domain.com"
                    className="w-full rounded-xl border border-obsidian-700 bg-obsidian-900 px-3.5 py-2.5 text-sm text-ivory-50 placeholder:text-obsidian-400 focus:border-gold-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-gold-500 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-obsidian-900 transition hover:bg-gold-400"
                  >
                    Join
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-obsidian-800 pt-8 text-xs text-obsidian-400 sm:flex-row">
          <p>© {new Date().getFullYear()} LOKA Mythological Atelier. All editions numbered.</p>
          <p className="font-mono text-[11px] tracking-wider">
            INSURED CRATE SHIPPING · LOST-WAX BRONZE · ARCHIVAL PROVENANCE
          </p>
        </div>
      </div>
    </footer>
  );
};
