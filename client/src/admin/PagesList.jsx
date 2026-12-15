import { useEffect, useMemo, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { api } from './api';
import { Alert, EmptyState, SkeletonRows, Stamp } from './ui';
import { relativeTime } from './format';
import { schemaForPage } from './schemas';

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'home', label: 'Home' },
  { id: 'mission', label: 'Missions' },
  { id: 'static', label: 'Pages' },
  { id: 'impact', label: 'Impact' },
  { id: 'involved', label: 'Get involved' },
];

function pageIcon(kind) {
  if (kind === 'home') return 'fa-house';
  if (kind === 'mission') return 'fa-hand-holding-heart';
  if (kind === 'impact') return 'fa-seedling';
  if (kind === 'involved') return 'fa-people-group';
  if (kind === 'legal') return 'fa-scale-balanced';
  return 'fa-file-lines';
}

export default function PagesList() {
  const context = useOutletContext() || {};
  const [pages, setPages] = useState(context.pages || []);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(!(context.pages || []).length);
  const [attempt, setAttempt] = useState(0);
  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (context.pages?.length) {
      setPages(context.pages);
      setLoading(false);
      return;
    }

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
  }, [attempt, context.pages]);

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
          <span className="studio-eyebrow">Content</span>
          <h1>All pages</h1>
          <p>Every page the website loads, with its current state and section count.</p>
        </div>
        <Link to="/admin" className="adm-btn adm-btn-quiet">
          Back to dashboard
        </Link>
      </header>

      {error ? (
        <div className="adm-card adm-card-body" style={{ marginBottom: 16 }}>
          <Alert tone="error" icon="fa-triangle-exclamation">
            <p>{error}</p>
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
          <div className="studio-toolbar">
            <div className="studio-search">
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

            <div className="studio-tabs" aria-label="Filter by page type">
              {TABS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={tab === item.id}
                  className={`studio-tab${tab === item.id ? ' is-active' : ''}`}
                  onClick={() => setTab(item.id)}
                >
                  {item.label}
                  <span className="adm-count" style={{ marginLeft: 5 }}>
                    {countFor(item.id)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="adm-card">
              <SkeletonRows rows={6} />
            </div>
          ) : visible.length ? (
            <div className="studio-pages-grid">
              {visible.map((page) => {
                const schema = schemaForPage(page);
                return (
                  <Link className="studio-pages-card" to={`/admin/pages/${page.id}`} key={page.id}>
                    <div className="studio-pages-card-top">
                      <span className="studio-pages-card-icon">
                        <i className={`fa-solid ${pageIcon(page.kind)}`} aria-hidden="true" />
                      </span>
                      <Stamp status={page.status} at={page.updatedAt} />
                    </div>

                    <div>
                      <h3>{page.title}</h3>
                      <p>{page.path}</p>
                    </div>

                    <div className="studio-pages-card-foot">
                      <span className="studio-pages-card-meta">
                        {schema ? `${schema.sections.length} sections · v${page.version}` : 'Linked page'}
                        <span className="adm-dot-sep" style={{ display: 'inline-block', margin: '0 6px' }} />
                        {relativeTime(page.updatedAt)}
                      </span>
                      <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                    </div>
                  </Link>
                );
              })}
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
        </>
      )}
    </>
  );
}
