import React from 'react';
import { X } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProfileModal } from './components/ProfileModal';
import { SearchModal } from './components/SearchModal';
import { AppProvider, useApp } from './context/AppContext';
import { CollectionPage } from './pages/CollectionPage';
import { CommunityPage } from './pages/CommunityPage';
import { HomePage } from './pages/HomePage';
import { MysteryPage } from './pages/MysteryPage';
import { StorePage } from './pages/StorePage';
import { UniversePage } from './pages/UniversePage';

const ToastStack: React.FC = () => {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0">
      {toasts.map((toast) => {
        const toneClasses =
          toast.tone === 'burgundy'
            ? 'border-gold-400/50 bg-burgundy-900 text-ivory-50'
            : toast.tone === 'gold'
            ? 'border-gold-500 bg-obsidian-900 text-ivory-50'
            : 'border-ivory-300 bg-ivory-50 text-obsidian-900';
        return (
          <div
            key={toast.id}
            className={`flex items-start justify-between gap-3 rounded-2xl border px-4 py-3 shadow-elevated ${toneClasses}`}
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider">{toast.title}</p>
              {toast.message && (
                <p className="mt-0.5 text-xs opacity-85">{toast.message}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="opacity-70 hover:opacity-100"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

const LokaShell: React.FC = () => {
  const { activePage } = useApp();

  return (
    <div className="flex min-h-screen flex-col bg-ivory-100 text-obsidian-900">
      <Navbar />
      <main className="flex-1">
        {activePage === 'home' && <HomePage />}
        {activePage === 'store' && <StorePage />}
        {activePage === 'universe' && <UniversePage />}
        {activePage === 'collection' && <CollectionPage />}
        {activePage === 'mystery' && <MysteryPage />}
        {activePage === 'community' && <CommunityPage />}
      </main>
      <Footer />

      <ProductDetailModal />
      <CartDrawer />
      <SearchModal />
      <ProfileModal />
      <ToastStack />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <LokaShell />
    </AppProvider>
  );
}

export default App;
