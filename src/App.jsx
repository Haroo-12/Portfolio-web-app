import React, { useEffect } from 'react';
import AppRouter from './Routers/AppRouter';
import ErrorBoundary from './Components/ErrorBoundary';

const hideAppLoader = () => {
  const loader = document.getElementById('app-loader');
  if (!loader || loader.dataset.state === 'done') return;
  loader.dataset.state = 'done';
  window.clearTimeout(window.__appLoaderTimer);
  const remove = () => loader.remove();
  loader.addEventListener('transitionend', remove, { once: true });
  window.setTimeout(remove, 600);
  window.requestAnimationFrame(() => loader.classList.add('app-loader--hidden'));
};

const AppError = () => (
  <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-obsidian px-6 text-center text-ivory">
    <p className="text-sm text-gray-400">Something went wrong while loading the site.</p>
    <button
      type="button"
      onClick={() => window.location.reload()}
      className="rounded-xl border border-white/10 bg-charcoal px-4 py-2 text-sm font-medium text-gray-300 transition-colors hover:border-white/40 hover:text-white"
    >
      Reload
    </button>
  </div>
);

const App = () => {
  useEffect(() => {
    hideAppLoader();
  }, []);

  return (
    <ErrorBoundary fallback={<AppError />}>
      <AppRouter />
    </ErrorBoundary>
  );
};

export default App;
