import React, { Suspense } from 'react';
import ErrorBoundary from './ErrorBoundary';

const SectionError = () => (
  <div className="mx-auto max-w-6xl px-5 py-20 text-center sm:px-8 border-t border-white/10">
    <p className="text-sm text-gray-400">This section couldn&apos;t be loaded.</p>
    <button
      type="button"
      onClick={() => window.location.reload()}
      className="mt-4 rounded-xl border border-white/10 bg-charcoal px-4 py-2 text-sm font-medium text-gray-300 transition-colors hover:border-white/40 hover:text-white"
    >
      Reload
    </button>
  </div>
);

// Reserves vertical space while a below-the-fold section chunk loads to avoid layout jumps.
const SectionPlaceholder = () => <div aria-hidden="true" className="min-h-screen" />;

const LazySection = ({ children }) => (
  <ErrorBoundary fallback={<SectionError />}>
    <Suspense fallback={<SectionPlaceholder />}>{children}</Suspense>
  </ErrorBoundary>
);

export default LazySection;
