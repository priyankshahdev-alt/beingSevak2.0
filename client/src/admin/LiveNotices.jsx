import { useCallback, useEffect, useState } from 'react';
import { useLiveQuery } from '@neon/realtime-react';
import { api } from './api';
import { Alert, EmptyState, SkeletonRows } from './ui';

function timeLabel(value) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

export default function LiveNotices() {
  const hasRealtime = Boolean(import.meta.env.NEON_REALTIME_URL);
  const [sealed, setSealed] = useState(null);
  const [error, setError] = useState('');

  const fetchSealed = useCallback(async () => {
    const data = await api('/api/admin/realtime/notices', { method: 'POST' });
    return data.sealedQuery;
  }, []);

  useEffect(() => {
    if (!hasRealtime) {
      setError('Realtime is not configured in this environment.');
      return undefined;
    }

    let alive = true;
    fetchSealed()
      .then((query) => {
        if (alive) setSealed(query);
      })
      .catch((requestError) => {
        if (alive) setError(requestError.message);
      });

    return () => {
      alive = false;
    };
  }, [hasRealtime, fetchSealed]);

  return (
    <section className="adm-card" aria-labelledby="adm-notices">
      <div className="adm-card-head">
        <h2 id="adm-notices">Notice board</h2>
        <span className="adm-count">{hasRealtime ? 'Live query' : 'Offline'}</span>
      </div>

      {error ? (
        <div className="adm-card-body">
          <Alert tone="error" icon="fa-satellite-dish">
            {error}
          </Alert>
        </div>
      ) : sealed ? (
        <NoticeBoard sealed={sealed} refreshQuery={fetchSealed} />
      ) : (
        <SkeletonRows rows={3} />
      )}
    </section>
  );
}

function NoticeBoard({ sealed, refreshQuery }) {
  const { data, status, error, utils } = useLiveQuery(sealed, { refreshQuery });
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState('');

  async function submit(event) {
    event.preventDefault();
    if (!title.trim()) {
      setFormError('Add a title.');
      return;
    }

    setBusy(true);
    setFormError('');

    try {
      const result = await api('/api/admin/notices', {
        method: 'POST',
        body: { title, body },
      });

      setTitle('');
      setBody('');

      if (result.txid) {
        try {
          await utils.awaitTxId(result.txid, 10_000);
        } catch {
          // The row may still arrive through the live query.
        }
      }
    } catch (requestError) {
      setFormError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  const rows = data ?? [];

  return (
    <>
      <form className="adm-live-form" onSubmit={submit}>
        <label className="adm-label adm-sr" htmlFor="adm-notice-title">
          Notice title
        </label>
        <input
          id="adm-notice-title"
          className="adm-input"
          placeholder="Add a notice"
          maxLength={160}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <input
          className="adm-input"
          placeholder="Details (optional)"
          maxLength={1000}
          value={body}
          onChange={(event) => setBody(event.target.value)}
        />
        <button className="adm-btn" type="submit" disabled={busy}>
          {busy ? 'Publishing…' : 'Publish'}
        </button>
      </form>

      {formError ? (
        <div className="adm-card-body adm-live-alert">
          <Alert tone="error" icon="fa-triangle-exclamation">
            {formError}
          </Alert>
        </div>
      ) : null}

      {error ? (
        <div className="adm-card-body adm-live-alert">
          <Alert tone="error" icon="fa-satellite-dish">
            Live updates stopped: {error.message}
          </Alert>
        </div>
      ) : null}

      {status === 'connecting' && !rows.length ? (
        <SkeletonRows rows={3} />
      ) : rows.length ? (
        <div className="adm-rows">
          {rows.map((note) => (
            <div className="adm-row" key={note.id}>
              <div className="adm-row-main">
                <div className="adm-row-title adm-live-title">{note.title}</div>
                <div className="adm-row-meta">{note.body || 'No details'}</div>
              </div>
              <div className="adm-row-side">
                <span className={`adm-stamp ${status === 'live' ? 'is-live' : 'is-draft'}`}>
                  <span className="adm-stamp-dot" />
                  {status === 'live' ? 'Live' : 'Syncing'}
                </span>
                <span className="adm-row-time">{timeLabel(note.created_at)}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState icon="fa-satellite-dish" title="No notices yet">
          Publish one above and it appears here without a refresh.
        </EmptyState>
      )}
    </>
  );
}
