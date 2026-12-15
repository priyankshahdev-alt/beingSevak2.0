import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from './api';
import { Alert, EmptyState, SkeletonRows, Stamp } from './ui';
import { kindLabel, relativeTime } from './format';

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'home', label: 'Home' },
  { id: 'mission', label: 'Missions' },
  { id: 'impact', label: 'Impact' },
  { id: 'static', label: 'Pages' },
];

export default function PagesList() {
  const [pages, setPages] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [attempt, setAttempt] = useState(0);
  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError('');

    api('/api/admin/pages')
      .then((result) => {
        if (alive) setPages(result.pages || []);
      })
      .catch((requestError) => {
        if (alive) setError(requestError.message);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [attempt]);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return pages.filter((page) => {
      if (tab !== 'all' && page.kind !== tab) return false;
      if (!needle) return true;
      return (
        page.title.toLowerCase().includes(needle) ||
        page.slug.toLowerCase().includes(needle) ||
        page.path.toLowerCase().includes(needle)
      );
    });
  }, [pages, tab, query]);

  const countFor = (id) =>
    id === 'all' ? pages.length : pages.filter((page) => page.kind === id).length;

  return (
    <>
      <header className="adm-page-head">
        <div>
          <h1>Pages</h1>
          <p>Every page the website loads, with its current state.</p>
        </div>
      </header>

      {error ? (
        <div className="adm-card adm-card-body">
          <Alert tone="error" icon="fa-triangle-exclamation">
            <p>{error}</p>
            <p className="adm-hint" style={{ marginTop: 6 }}>
              In development, run <span className="adm-mono">npm run dev</span> from the project
              root. It starts the API first, then the site.
            </p>
            <button
              type="button"
              className="adm-btn adm-btn-quiet"
              style={{ marginTop: 10 }}
              onClick={() => setAttempt((value) => value + 1)}
            >
              Try again
            </button>
          </Alert>
        </div>
      ) : (
        <>
          <div className="adm-toolbar">
        <div className="adm-search">
          <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
          <label className="adm-eyebrow" htmlFor="adm-page-search" style={{ position: 'absolute', left: -9999 }}>
            Search pages
          </label>
          <input
            id="adm-page-search"
            className="adm-input"
            type="search"
            placeholder="Search pages"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        <div className="adm-tabs" aria-label="Filter by page type">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={tab === item.id}
              className={`adm-tab${tab === item.id ? ' is-active' : ''}`}
              onClick={() => setTab(item.id)}
            >
              {item.label}
              <span className="adm-count" style={{ marginLeft: 6 }}>
                {countFor(item.id)}
              </span>
            </button>
          ))}
        </div>
      </div>

      <section className="adm-card" aria-label="Pages">
        {loading ? (
          <SkeletonRows rows={6} />
        ) : visible.length ? (
          <div className="adm-rows">
            {visible.map((page) => (
              <Link className="adm-row adm-row-link" to={`/admin/pages/${page.id}`} key={page.id}>
                <div className="adm-row-main">
                  <div className="adm-row-title">{page.title}</div>
                  <div className="adm-row-meta">
                    <span>{kindLabel(page.kind)}</span>
                    <span className="adm-dot-sep" aria-hidden="true" />
                    <span className="adm-mono">{page.path}</span>
                  </div>
                </div>
                <div className="adm-row-side">
                  <Stamp status={page.status} at={page.updatedAt} />
                  <span className="adm-row-time">{relativeTime(page.updatedAt)}</span>
                  <i className="fa-solid fa-chevron-right adm-row-chevron" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        ) : pages.length ? (
          <EmptyState icon="fa-magnifying-glass" title="No pages match this filter">
            Clear the search or pick another type.
          </EmptyState>
        ) : (
          <EmptyState icon="fa-file-lines" title="No content yet">
            The database has no pages yet. Run <span className="adm-mono">npm run db:import</span>{' '}
            to load the current site content.
          </EmptyState>
        )}
      </section>
        </>
      )}
    </>
  );
}
