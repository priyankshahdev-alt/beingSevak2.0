import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from './api';
import { Alert, EmptyState, SkeletonRows } from './ui';
import { relativeTime } from './format';

const FILTERS = [
  { id: 'all', label: 'All activity' },
  { id: 'pages', label: 'Pages' },
  { id: 'media', label: 'Media' },
  { id: 'security', label: 'Security' },
];

function metaFor(action) {
  if (action === 'page.update') {
    return { icon: 'fa-pen', label: 'Page updated', group: 'pages', tone: '' };
  }
  if (action === 'page.create') {
    return { icon: 'fa-plus', label: 'Page created', group: 'pages', tone: '' };
  }
  if (action === 'page.archive') {
    return { icon: 'fa-box-archive', label: 'Page archived', group: 'pages', tone: '' };
  }
  if (action === 'media.upload' || action === 'media.create') {
    return { icon: 'fa-image', label: 'Image uploaded', group: 'media', tone: 'is-media' };
  }
  if (action === 'media.delete') {
    return { icon: 'fa-trash', label: 'Image deleted', group: 'media', tone: 'is-media' };
  }
  if (action === 'password.change') {
    return { icon: 'fa-key', label: 'Password changed', group: 'security', tone: 'is-security' };
  }
  if (action === 'notice.create') {
    return { icon: 'fa-bullhorn', label: 'Notice published', group: 'security', tone: '' };
  }
  if (action === 'settings.update') {
    return { icon: 'fa-sliders', label: 'Settings updated', group: 'pages', tone: '' };
  }
  return { icon: 'fa-circle-info', label: action || 'Update', group: 'all', tone: '' };
}

function describe(row) {
  const meta = metaFor(row.action);
  const pageName = row.pageTitle || row.diff?.title || '';
  const version = row.diff?.toVersion;

  if (row.action.startsWith('page.')) {
    return {
      title: pageName || 'Website page',
      version,
      subtitle: meta.label,
      link: row.entityId ? `/admin/pages/${row.entityId}` : '',
    };
  }

  if (row.action.startsWith('media.')) {
    const urlName = row.diff?.url ? decodeURIComponent(String(row.diff.url).split('/').pop()) : '';
    return {
      title: row.mediaFilename || urlName || 'Media file',
      version: '',
      subtitle: meta.label,
      link: '',
    };
  }

  if (row.action === 'password.change') {
    return { title: 'Admin account', version: '', subtitle: 'Password changed', link: '' };
  }

  if (row.action === 'notice.create') {
    return {
      title: row.diff?.title || 'Notice board',
      version: '',
      subtitle: 'Notice published',
      link: '',
    };
  }

  return {
    title: pageName || meta.label,
    version,
    subtitle: meta.label,
    link: row.entityId && row.entity === 'page' ? `/admin/pages/${row.entityId}` : '',
  };
}

export default function Activity() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [attempt, setAttempt] = useState(0);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError('');

    api('/api/admin/activity?limit=80')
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

  const entries = useMemo(() => {
    const rows = data?.activity || [];
    if (filter === 'all') return rows;
    return rows.filter((row) => metaFor(row.action).group === filter);
  }, [data, filter]);

  return (
    <>
      <header className="adm-page-head">
        <div>
          <span className="studio-eyebrow">Workspace</span>
          <h1>Activity</h1>
          <p>Every content and account change, recorded from the live audit trail.</p>
        </div>
        <Link to="/admin" className="adm-btn adm-btn-quiet">
          Back to dashboard
        </Link>
      </header>

      {error ? (
        <div style={{ marginBottom: 16 }}>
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
      ) : null}

      <div className="studio-toolbar">
        <div className="studio-tabs" aria-label="Filter activity">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`studio-tab${filter === item.id ? ' is-active' : ''}`}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="studio-hint" style={{ marginLeft: 'auto' }}>
          {loading ? 'Loading…' : `${entries.length} entries`}
        </span>
      </div>

      <section className="studio-timeline" aria-label="Activity history">
        {loading ? (
          <SkeletonRows rows={6} />
        ) : entries.length ? (
          entries.map((row) => {
            const meta = metaFor(row.action);
            const detail = describe(row);
            return (
              <div className="studio-timeline-item" key={row.id}>
                <span className={`studio-timeline-icon ${meta.tone}`}>
                  <i className={`fa-solid ${meta.icon}`} aria-hidden="true" />
                </span>
                <div className="studio-timeline-main">
                  <div className="studio-timeline-title">
                    {detail.link ? <Link to={detail.link}>{detail.title}</Link> : detail.title}
                    {detail.version ? (
                      <span className="studio-pill is-quiet">v{detail.version}</span>
                    ) : null}
                  </div>
                  <div className="studio-timeline-meta">
                    <span>{detail.subtitle}</span>
                    {row.actor ? (
                      <>
                        <span className="adm-dot-sep" aria-hidden="true" />
                        <span>{row.actor}</span>
                      </>
                    ) : null}
                    {row.pagePath ? (
                      <>
                        <span className="adm-dot-sep" aria-hidden="true" />
                        <span className="adm-mono">{row.pagePath}</span>
                      </>
                    ) : null}
                  </div>
                </div>
                <span className="studio-timeline-time">{relativeTime(row.createdAt)}</span>
              </div>
            );
          })
        ) : (
          <EmptyState icon="fa-clock-rotate-left" title="No activity yet">
            Changes made in the admin will appear here.
          </EmptyState>
        )}
      </section>
    </>
  );
}
