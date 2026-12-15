const KIND_LABELS = {
  home: 'Home',
  static: 'Page',
  involved: 'Get involved',
  mission: 'Mission',
  impact: 'Impact story',
  legal: 'Legal',
};

export function kindLabel(kind) {
  return KIND_LABELS[kind] || 'Page';
}

export function relativeTime(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';

  const diff = Date.now() - date.getTime();
  if (diff < 60_000) return 'just now';

  const minutes = Math.floor(diff / 60_000);
  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} h ago`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} d ago`;

  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

export function stampLabel(status, at) {
  if (status === 'draft') return 'Draft';
  if (status === 'archived') return 'Archived';
  if (!at) return 'Live';

  const date = new Date(at);
  if (Number.isNaN(date.getTime())) return 'Live';

  const now = new Date();
  const sameDay = date.toDateString() === now.toDateString();
  if (!sameDay) {
    return `Live · ${date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}`;
  }

  return `Live · ${date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })}`;
}
