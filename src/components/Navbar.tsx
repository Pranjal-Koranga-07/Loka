import React, { useState } from 'react';
import {
  Compass,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageId } from '../types';

const NAV_ITEMS: { id: PageId; label: string; subtitle: string }[] = [
  { id: 'home', label: 'Sanctum', subtitle: 'Home' },
  { id: 'store', label: 'Atelier', subtitle: 'Store' },
  { id: 'universe', label: 'Five Lokas', subtitle: 'Universe' },
  { id: 'collection', label: 'Vault', subtitle: 'Collection' },
  { id: 'mystery', label: 'Reliquary', subtitle: 'Mystery' },
  { id: 'community', label: 'Guild Hall', subtitle: 'Community' },
];

export const Navbar: React.FC = () => {
  const {
    activePage,
    setActivePage,
    currency,
    toggleCurrency,
    cartCount,
    vaultShards,
    setIsCartOpen,
    setIsSearchOpen,
    setIsProfileOpen,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-ivory-300/90 bg-ivory-50/90 backdrop-blur-md">
      {/* Top thin announcement strip */}
      <div className="border-b border-gold-400/20 bg-obsidian-900 px-4 py-1.5 text-center text-[11px] tracking-[0.2em] text-ivory-200 uppercase">
        <span className="text-gold-400">Cycle II Sovereign Allocation</span>
        <span className="mx-2 text-obsidian-500">·</span>
        <span>Insured Global Crate Dispatch · Use Sigil</span>{' '}
        <span className="font-mono font-medium text-gold-400">LOKA10</span>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Mark */}
        <button
          type="button"
          onClick={() => handleNavigate('home')}
          className="group flex items-center gap-3 text-left"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/60 bg-obsidian-900 text-gold-400 transition-transform duration-300 group-hover:rotate-12">
            <Compass className="h-5 w-5" />
          </span>
          <div>
            <span className="block font-display text-2xl leading-none tracking-[0.14em] text-obsidian-900">
              LOKA
            </span>
            <span className="block font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-obsidian-500">
              Mythic Atelier
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] transition-all ${
                  isActive
                    ? 'bg-obsidian-900 text-ivory-50 shadow-card'
                    : 'text-obsidian-700 hover:bg-ivory-200/80 hover:text-obsidian-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={() => handleNavigate('mystery')}
            title="Vault Shards — Open Mystery Reliquary"
            className="hidden items-center gap-1.5 rounded-full border border-gold-400/50 bg-gold-200/40 px-3 py-1.5 text-xs font-medium text-obsidian-900 transition hover:bg-gold-200/70 sm:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold-600" />
            <span className="font-mono font-semibold">{vaultShards}</span>
            <span className="hidden text-[10px] uppercase tracking-wider text-obsidian-500 xl:inline">
              Shards
            </span>
          </button>

          <button
            type="button"
            onClick={toggleCurrency}
            className="rounded-full border border-ivory-300 bg-ivory-100 px-2.5 py-1.5 font-mono text-[11px] font-medium text-obsidian-800 transition hover:border-gold-500"
            title="Switch display currency"
          >
            {currency}
          </button>

          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory-300 bg-ivory-100 text-obsidian-800 transition hover:border-obsidian-900 hover:bg-ivory-200"
            aria-label="Search Loka archive (Ctrl+K)"
            title="Search (Ctrl+K)"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsProfileOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory-300 bg-ivory-100 text-obsidian-800 transition hover:border-obsidian-900 hover:bg-ivory-200"
            aria-label="Collector Passport"
            title="Collector Passport"
          >
            <User className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative flex h-9 items-center gap-2 rounded-full bg-burgundy-800 px-3.5 text-xs font-medium text-ivory-50 shadow-card transition hover:bg-burgundy-900"
            aria-label="Open acquisition bag"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Bag</span>
            <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-gold-400 px-1 font-mono text-[11px] font-bold text-obsidian-900">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory-300 bg-ivory-100 text-obsidian-900 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-ivory-300 bg-ivory-50 px-4 py-4 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition ${
                    isActive
                      ? 'border-obsidian-900 bg-obsidian-900 text-ivory-50'
                      : 'border-ivory-300 bg-ivory-100 text-obsidian-800'
                  }`}
                >
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    {item.label}
                  </span>
                  <span className="text-[10px] opacity-70">{item.subtitle}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
