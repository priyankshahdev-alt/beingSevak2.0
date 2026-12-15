import { useEffect, useMemo, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { api } from './api';
import { Alert, EmptyState, SkeletonRows } from './ui';
import { kindLabel, relativeTime } from './format';
import { schemaForPage, sectionCount } from './schemas';
import LiveNotices from './LiveNotices';

function StatCard({ label, value, note, icon }) {
  return (
    <article className="studio-stat-card">
      <div className="studio-stat-top">
        <span className="studio-stat-label">{label}</span>
        <span className="studio-stat-icon">
          <i className={`fa-solid ${icon}`} aria-hidden="true" />
        </span>
      </div>
      <div className="studio-stat-value">{value}</div>
      {note ? <div className="studio-stat-note">{note}</div> : null}
    </article>
  );
}

export default function Overview() {
  const { pages = [] } = useOutletContext() || {};
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError('');

    api('/api/admin/overview')
      .then((result) => {
        if (alive) setData(result);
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

  const counts = data?.counts;
  const publishedSections = useMemo(
    () => pages.reduce((total, page) => total + sectionCount(page), 0),
    [pages],
  );
  const lastPublished = data?.recent?.[0] || null;

  return (
    <>
      <header className="adm-page-head">
        <div>
          <span className="studio-eyebrow">Workspace</span>
          <h1>Content overview</h1>
          <p>Everything published on beingsevak.org, in one warm, quiet place.</p>
        </div>
        <Link to="/admin/activity" className="adm-btn adm-btn-quiet">
          <i className="fa-solid fa-clock-rotate-left" aria-hidden="true" />
          View activity
        </Link>
      </header>

      {error ? (
        <div style={{ marginBottom: 18 }}>
          <Alert tone="error" icon="fa-triangle-exclamation">
            <p>{error}</p>
            <p style={{ marginTop: 6 }}>
              If this keeps happening, the database may not be configured yet.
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
      ) : null}

      <div className="studio-dash-stats">
        <StatCard
          label="Published sections"
          value={loading || !pages.length ? '—' : publishedSections}
          note={`${pages.length || counts?.total || 0} pages across the website`}
          icon="fa-layer-group"
        />
        <StatCard
          label="Media uploads"
          value={loading ? '—' : (counts?.media ?? 0)}
          note="Files uploaded through the studio and stored on Cloudinary"
          icon="fa-image"
        />
        <StatCard
          label="Last published"
          value={loading ? '—' : lastPublished ? relativeTime(lastPublished.updatedAt) : '—'}
          note={lastPublished ? lastPublished.title : 'No published changes yet'}
          icon="fa-wand-magic-sparkles"
        />
      </div>

      <div className="studio-dash-split">
        <section className="studio-dash-card" aria-labelledby="studio-recent">
          <div className="studio-dash-card-head">
            <h2 id="studio-recent">Recent changes</h2>
            <Link to="/admin/activity">All activity</Link>
          </div>

          {loading ? (
            <SkeletonRows rows={4} />
          ) : data?.recent?.length ? (
            <div>
              {data.recent.map((page) => (
                <Link className="studio-change-row" to={`/admin/pages/${page.id}`} key={page.id}>
                  <span className="studio-change-icon">
                    <i
                      className={`fa-solid ${
                        page.kind === 'mission'
                          ? 'fa-hand-holding-heart'
                          : page.kind === 'home'
                            ? 'fa-house'
                            : 'fa-file-lines'
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="studio-change-main">
                    <span className="studio-change-title">{page.title}</span>
                    <span className="studio-change-meta">
                      <span>{kindLabel(page.kind)}</span>
                      <span className="adm-dot-sep" aria-hidden="true" />
                      <span className="studio-pill is-quiet">v{page.version}</span>
                    </span>
                  </span>
                  <span className="studio-change-time">{relativeTime(page.updatedAt)}</span>
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState icon="fa-file-lines" title="Nothing published yet">
              Pages appear here once content is saved from the admin.
            </EmptyState>
          )}
        </section>

        <section className="studio-dash-card" aria-labelledby="studio-pages">
          <div className="studio-dash-card-head">
            <h2 id="studio-pages">Pages</h2>
            <Link to="/admin/pages">Open all</Link>
          </div>

          {loading || !pages.length ? (
            <SkeletonRows rows={4} />
          ) : (
            <div className="studio-page-grid">
              {pages.slice(0, 8).map((page) => {
                const schema = schemaForPage(page);
                return (
                  <Link className="studio-page-card" to={`/admin/pages/${page.id}`} key={page.id}>
                    <span className="studio-page-card-icon">
                      <i
                        className={`fa-solid ${
                          page.kind === 'mission'
                            ? 'fa-hand-holding-heart'
                            : page.kind === 'home'
                              ? 'fa-house'
                              : 'fa-file-lines'
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="studio-page-card-main">
                      <span className="studio-page-card-title">{page.title}</span>
                      <span className="studio-page-card-meta">
                        {schema ? `${schema.sections.length} sections` : 'Linked page'}
                      </span>
                    </span>
                    <i className="fa-solid fa-chevron-right studio-page-card-arrow" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>
          )}
        </section>
      </div>

      <section className="studio-dash-card" aria-labelledby="studio-steps" style={{ marginBottom: 20 }}>
        <div className="studio-dash-card-head">
          <h2 id="studio-steps">Publishing is three simple steps</h2>
          <span className="studio-hint">No code, no waiting for a developer.</span>
        </div>
        <div className="studio-steps">
          <div className="studio-step">
            <span className="studio-step-num">1</span>
            <div>
              <h3>Edit a section</h3>
              <p>Pick a page, open a section and update the copy, image or list.</p>
            </div>
          </div>
          <div className="studio-step">
            <span className="studio-step-num">2</span>
            <div>
              <h3>Preview the change</h3>
              <p>See the draft on desktop, tablet or mobile before anyone else does.</p>
            </div>
          </div>
          <div className="studio-step">
            <span className="studio-step-num">3</span>
            <div>
              <h3>Save & publish</h3>
              <p>Publish instantly and keep the previous version in history.</p>
            </div>
          </div>
        </div>
      </section>

      <LiveNotices />
    </>
  );
}
