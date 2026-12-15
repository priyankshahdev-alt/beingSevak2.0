import { useEffect, useState } from 'react';
import { api } from './api';
import { Alert, EmptyState, SkeletonRows, Stat, Stamp } from './ui';
import { kindLabel, relativeTime } from './format';
import LiveNotices from './LiveNotices';

export default function Overview() {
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

  return (
    <>
      <header className="adm-page-head">
        <div>
          <h1>Overview</h1>
          <p>Everything published on beingsevak.org, in one place.</p>
        </div>
      </header>

      {error ? (
        <div style={{ marginBottom: 20 }}>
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

      <div className="adm-stats">
        <Stat label="Content" value={loading ? '—' : (counts?.total ?? 0)} note="Pages and missions" />
        <Stat label="Missions" value={loading ? '—' : (counts?.missions ?? 0)} />
        <Stat label="Impact stories" value={loading ? '—' : (counts?.impact ?? 0)} />
        <Stat label="Media" value={loading ? '—' : (counts?.media ?? 0)} note="Images and files" />
      </div>

      <div className="adm-split">
        <section className="adm-card" aria-labelledby="adm-recent">
          <div className="adm-card-head">
            <h2 id="adm-recent">Recently updated</h2>
            <span className="adm-count">{loading ? '' : `${data?.recent?.length ?? 0}`}</span>
          </div>

          {loading ? (
            <SkeletonRows rows={4} />
          ) : data?.recent?.length ? (
            <div className="adm-rows">
              {data.recent.map((page) => (
                <div className="adm-row" key={page.id}>
                  <div className="adm-row-main">
                    <div className="adm-row-title">{page.title}</div>
                    <div className="adm-row-meta">
                      <span>{kindLabel(page.kind)}</span>
                      <span className="adm-dot-sep" aria-hidden="true" />
                      <span className="adm-mono">/{page.slug}</span>
                    </div>
                  </div>
                  <div className="adm-row-side">
                    <Stamp status={page.status} at={page.updatedAt} />
                    <span className="adm-row-time">{relativeTime(page.updatedAt)}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState icon="fa-file-lines" title="Nothing published yet">
              Pages appear here once content is saved from the admin.
            </EmptyState>
          )}
        </section>

        <section className="adm-card" aria-labelledby="adm-drafts">
          <div className="adm-card-head">
            <h2 id="adm-drafts">Drafts</h2>
            <span className="adm-count">{loading ? '' : `${data?.drafts?.length ?? 0}`}</span>
          </div>

          {loading ? (
            <SkeletonRows rows={2} />
          ) : data?.drafts?.length ? (
            <div className="adm-rows">
              {data.drafts.map((page) => (
                <div className="adm-row" key={page.id}>
                  <div className="adm-row-main">
                    <div className="adm-row-title">{page.title}</div>
                    <div className="adm-row-meta">
                      <span>{kindLabel(page.kind)}</span>
                      <span className="adm-dot-sep" aria-hidden="true" />
                      <span className="adm-row-time">{relativeTime(page.updatedAt)}</span>
                    </div>
                  </div>
                  <div className="adm-row-side">
                    <Stamp status="draft" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState icon="fa-pen-ruler" title="No drafts">
              Anything saved as a draft stays out of the live site until it is published.
            </EmptyState>
          )}
        </section>
      </div>

      <div className="adm-live-block">
        <LiveNotices />
      </div>
    </>
  );
}
