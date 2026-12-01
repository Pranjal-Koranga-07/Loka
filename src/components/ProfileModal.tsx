import React, { useState } from 'react';
import { Award, PackageCheck, Shield, Sparkles, User, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatPrice, formatShortDate } from '../utils/format';

export const ProfileModal: React.FC = () => {
  const {
    isProfileOpen,
    setIsProfileOpen,
    collectorName,
    collectorHandle,
    updateCollectorProfile,
    ownedCollectibles,
    orders,
    vaultShards,
    solvedCipherIds,
    currency,
    setActivePage,
  } = useApp();

  const [nameInput, setNameInput] = useState(collectorName);
  const [handleInput, setHandleInput] = useState(collectorHandle);

  if (!isProfileOpen) return null;

  const rankTitle =
    ownedCollectibles.length >= 6
      ? 'Sovereign Custodian'
      : ownedCollectibles.length >= 3
      ? 'Archival Steward'
      : 'Initiate Patron';

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCollectorProfile(nameInput, handleInput);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian-900/75 p-4 backdrop-blur-sm"
      onClick={() => setIsProfileOpen(false)}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-gold-500/40 bg-ivory-50 p-6 shadow-elevated sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setIsProfileOpen(false)}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-ivory-300 text-obsidian-700 hover:bg-obsidian-900 hover:text-ivory-50"
          aria-label="Close passport"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Passport Header */}
        <div className="flex flex-wrap items-center gap-4 border-b border-ivory-300 pb-6">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-obsidian-900 text-gold-400">
            <User className="h-7 w-7" />
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-600">
              Loka Collector Passport
            </p>
            <h2 className="font-serif text-3xl font-semibold text-obsidian-900">{collectorName}</h2>
            <p className="font-mono text-xs text-obsidian-500">
              {collectorHandle} · {rankTitle}
            </p>
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-ivory-300 bg-ivory-100 p-4 text-center">
            <Shield className="mx-auto h-4 w-4 text-burgundy-800" />
            <p className="mt-1.5 font-mono text-xl font-bold text-obsidian-900">
              {ownedCollectibles.length}
            </p>
            <p className="text-[10px] uppercase tracking-wider text-obsidian-500">Vault Pieces</p>
          </div>
          <div className="rounded-2xl border border-ivory-300 bg-ivory-100 p-4 text-center">
            <Sparkles className="mx-auto h-4 w-4 text-gold-600" />
            <p className="mt-1.5 font-mono text-xl font-bold text-obsidian-900">{vaultShards}</p>
            <p className="text-[10px] uppercase tracking-wider text-obsidian-500">Vault Shards</p>
          </div>
          <div className="rounded-2xl border border-ivory-300 bg-ivory-100 p-4 text-center">
            <Award className="mx-auto h-4 w-4 text-gold-600" />
            <p className="mt-1.5 font-mono text-xl font-bold text-obsidian-900">
              {solvedCipherIds.length}/3
            </p>
            <p className="text-[10px] uppercase tracking-wider text-obsidian-500">Oracle Seals</p>
          </div>
        </div>

        {/* Edit Identity */}
        <form onSubmit={handleSave} className="mt-6 rounded-2xl border border-ivory-300 bg-ivory-100 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian-600">
            Update Guild Signature
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Collector Name"
              className="rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2 text-xs text-obsidian-900 focus:border-gold-500 focus:outline-none"
            />
            <input
              type="text"
              value={handleInput}
              onChange={(e) => setHandleInput(e.target.value)}
              placeholder="@handle"
              className="rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2 font-mono text-xs text-obsidian-900 focus:border-gold-500 focus:outline-none"
            />
          </div>
          <div className="mt-3 flex justify-end">
            <button
              type="submit"
              className="rounded-full bg-obsidian-900 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ivory-50 transition hover:bg-burgundy-800"
            >
              Save Identity
            </button>
          </div>
        </form>

        {/* Order History */}
        <div className="mt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-obsidian-500">
              Acquisition Ledger ({orders.length})
            </h3>
            <button
              type="button"
              onClick={() => {
                setIsProfileOpen(false);
                setActivePage('collection');
              }}
              className="text-xs font-medium text-burgundy-800 hover:underline"
            >
              Open Full Vault →
            </button>
          </div>

          <div className="mt-3 space-y-2.5">
            {orders.slice(0, 4).map((ord) => (
              <div
                key={ord.orderId}
                className="flex items-center justify-between rounded-xl border border-ivory-300 bg-ivory-100 px-4 py-3 text-xs"
              >
                <div className="flex items-center gap-3">
                  <PackageCheck className="h-4 w-4 text-gold-600" />
                  <div>
                    <p className="font-mono font-semibold text-obsidian-900">{ord.orderId}</p>
                    <p className="text-[11px] text-obsidian-500">
                      {formatShortDate(ord.placedAt)} · {ord.items.length} line item(s)
                    </p>
                  </div>
                </div>
                <span className="font-mono font-semibold text-obsidian-900">
                  {formatPrice(ord.totalUsd, currency)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
