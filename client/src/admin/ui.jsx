import { stampLabel } from './format';

export function Stamp({ status = 'published', at }) {
  const cls = status === 'draft' ? 'is-draft' : status === 'archived' ? 'is-archived' : 'is-live';
  return (
    <span className={`adm-stamp ${cls}`}>
      <span className="adm-stamp-dot" aria-hidden="true" />
      {stampLabel(status, at)}
    </span>
  );
}

export function Alert({ tone = 'info', icon = 'fa-circle-info', children }) {
  const cls = tone === 'error' ? 'is-error' : tone === 'good' ? 'is-good' : '';
  return (
    <div className={`adm-alert ${cls}`} role={tone === 'error' ? 'alert' : 'status'}>
      <i className={`fa-solid ${icon}`} aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}

export function EmptyState({ icon = 'fa-inbox', title, children }) {
  return (
    <div className="adm-empty">
      <i className={`fa-solid ${icon}`} aria-hidden="true" />
      <span className="adm-empty-title">{title}</span>
      {children ? <span className="adm-empty-text">{children}</span> : null}
    </div>
  );
}

export function Stat({ label, value, note }) {
  return (
    <div className="adm-stat">
      <span className="adm-stat-label">{label}</span>
      <span className="adm-stat-value">{value}</span>
      {note ? <span className="adm-stat-note">{note}</span> : null}
    </div>
  );
}

export function SkeletonRows({ rows = 3 }) {
  return (
    <div aria-hidden="true">
      {Array.from({ length: rows }).map((_, index) => (
        <div className="adm-skeleton-row" key={index}>
          <span className="adm-skeleton" style={{ width: `${58 + ((index * 13) % 30)}%` }} />
          <span className="adm-skeleton" />
        </div>
      ))}
    </div>
  );
}
