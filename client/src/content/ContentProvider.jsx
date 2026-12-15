import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const ContentContext = createContext({ pages: {}, settings: null, ready: false });
const CACHE_KEY = 'bs-content-v1';

/**
 * Fetches /api/content once, caches it, and exposes pages by slug. The public
 * site always falls back to its bundled defaults if this fails.
 *
 * Saves in the admin broadcast on "bs-content", so any open public tab
 * refetches without a manual reload.
 */
export function ContentProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        return {
          pages: parsed.pages || {},
          settings: parsed.settings || null,
          ready: false,
        };
      }
    } catch {
      // Ignore a corrupt cache.
    }
    return { pages: {}, settings: null, ready: false };
  });

  const load = useCallback(async () => {
    try {
      const response = await fetch('/api/content', {
        cache: 'no-store',
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) {
        throw new Error(`Content request failed (${response.status})`);
      }

      const data = await response.json();
      const pages = {};

      for (const page of data.pages || []) {
        const key = page.slug === 'home' ? 'home' : page.path.replace(/^\//, '') || page.slug;
        pages[key] = page;
      }

      const next = { pages, settings: data.settings || null, ready: true };
      setState(next);

      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ pages, settings: next.settings }));
      } catch {
        // Storage can be full or blocked; the in-memory copy still works.
      }
    } catch {
      setState((current) => ({ ...current, ready: true }));
    }
  }, []);

  useEffect(() => {
    load();

    if (typeof BroadcastChannel === 'undefined') return undefined;

    const channel = new BroadcastChannel('bs-content');
    const onMessage = () => load();
    channel.addEventListener('message', onMessage);

    return () => {
      channel.removeEventListener('message', onMessage);
      channel.close();
    };
  }, [load]);

  const value = useMemo(() => state, [state]);
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function usePageData(key) {
  const { pages } = useContext(ContentContext);
  return pages[key]?.data ?? null;
}

export function usePage(key) {
  const { pages } = useContext(ContentContext);
  return pages[key] ?? null;
}

export function useSiteSettings() {
  return useContext(ContentContext).settings;
}

export function useContentReady() {
  return useContext(ContentContext).ready;
}
