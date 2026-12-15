const IMAGE_RE = /\.(png|jpe?g|webp|gif|avif|svg)(\?|$)/i;

function asImage(value) {
  if (typeof value !== 'string' || !value) return '';
  return IMAGE_RE.test(value) || value.startsWith('/api/media/') ? value : '';
}

function findImage(value, depth = 0) {
  if (!value || depth > 4) return '';
  if (typeof value === 'string') return asImage(value);
  if (Array.isArray(value)) {
    for (const item of value) {
      const image = findImage(item, depth + 1);
      if (image) return image;
    }
    return '';
  }
  if (typeof value === 'object') {
    for (const key of ['image', 'src', 'photo', 'logo', 'thumbnail']) {
      const image = asImage(value[key]);
      if (image) return image;
    }
    for (const item of Object.values(value)) {
      const image = findImage(item, depth + 1);
      if (image) return image;
    }
  }
  return '';
}

function findList(value) {
  if (Array.isArray(value)) return value;
  if (!value || typeof value !== 'object') return [];

  for (const key of [
    'items',
    'slides',
    'cards',
    'photos',
    'months',
    'stats',
    'values',
    'testimonials',
    'features',
    'steps',
    'initiatives',
    'pillars',
  ]) {
    if (Array.isArray(value[key])) return value[key];
  }

  for (const item of Object.values(value)) {
    if (Array.isArray(item)) return item;
  }
  return [];
}

function pick(source, keys) {
  if (!source || typeof source !== 'object') return '';
  for (const key of keys) {
    const value = source[key];
    if (typeof value === 'string' && value.trim()) return value;
  }
  return '';
}

function itemImage(item) {
  if (!item || typeof item !== 'object') return '';
  return asImage(item.image) || asImage(item.src) || asImage(item.photo) || asImage(item.logo);
}

function itemTitle(item, index) {
  if (typeof item === 'string') return item;
  return (
    pick(item, ['title', 'name', 'label', 'value', 'heading', 'month', 'alt']) ||
    `Item ${index + 1}`
  );
}

function itemText(item) {
  if (!item || typeof item !== 'object') return '';
  return pick(item, ['text', 'description', 'blurb', 'message', 'quote', 'role', 'raised', 'funded']);
}

function itemExtra(item) {
  if (!item || typeof item !== 'object') return '';
  return pick(item, ['number', 'value', 'tag', 'icon', 'percent']);
}

function Progress({ value }) {
  if (!value || typeof value !== 'string') return null;
  return (
    <span className="adm-preview-progress">
      <span style={{ width: value }} />
    </span>
  );
}

export default function SectionPreview({ section, value, pageTitle }) {
  if (!section) return null;

  const key = section.key;
  const isString = typeof value === 'string';
  const list = findList(value);
  const image = findImage(value);
  const title = isString
    ? value
    : pick(value, [
        'title',
        'header',
        'name',
        'heading',
        'eyebrow',
        'amount',
        'label',
        'missionTitle',
        'visionTitle',
        'giveTitle',
      ]);
  const body = isString
    ? ''
    : pick(value, [
        'body',
        'paragraph',
        'text',
        'lead',
        'message',
        'quote',
        'description',
        'missionText',
        'visionText',
        'giveText',
        'body1',
        'body2',
      ]);

  const hasStats =
    list.length > 0 &&
    list.every(
      (item) =>
        item &&
        typeof item === 'object' &&
        typeof item.value === 'string' &&
        typeof item.label === 'string' &&
        !itemImage(item),
    );

  const isLogos =
    key === 'partners' ||
    (list.length > 0 && list.every((item) => typeof item === 'string' && asImage(item)));

  const isQuotes = key === 'testimonials' || key === 'celebrityNotes';
  const isPhotos = ['activities', 'gallery', 'photos'].includes(key);
  const isMonths = key === 'latestUpdates';
  const isHero = key === 'hero' || key === 'banner';
  const isStats = hasStats || key === 'stats';

  const isTicker = key === 'impactTicker';
  const cover = isLogos || isPhotos || isMonths || isTicker
    ? ''
    : isHero && list.length
      ? findImage(list[0]) || image
      : image;

  return (
    <div className="adm-preview-shell" aria-label={`${section.label} preview`}>
      {cover ? (
        <div
          className="adm-preview-cover"
          style={{ backgroundImage: `url("${cover}")` }}
          role="img"
          aria-label={title || section.label}
        >
          <span className="adm-preview-badge">
            {isHero && list.length > 1 ? `${list.length} slides` : section.label}
          </span>
        </div>
      ) : null}

      <div className="adm-preview-body">
        <div className="adm-preview-meta">
          <span>{pageTitle}</span>
          {section.label ? <span className="adm-preview-dot" /> : null}
          <span>{section.label}</span>
        </div>

        {isString ? <h3 className="adm-preview-title">{value}</h3> : null}

        {!isString && title ? <h3 className="adm-preview-title">{title}</h3> : null}
        {!isString && body ? <p className="adm-preview-text">{body}</p> : null}

        {isStats && list.length ? (
          <div className="adm-preview-stats">
            {list.slice(0, 4).map((item, index) => (
              <span className="adm-preview-stat" key={`${item.label}-${index}`}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </span>
            ))}
          </div>
        ) : null}

        {isLogos && list.length ? (
          <div className="adm-preview-logos">
            {list.slice(0, 8).map((item, index) => (
              <span className="adm-preview-logo" key={`${item}-${index}`}>
                <img src={item} alt="" />
              </span>
            ))}
          </div>
        ) : null}

        {isQuotes && list.length ? (
          <div className="adm-preview-quotes">
            {list.slice(0, 2).map((item, index) => (
              <figure className="adm-preview-quote" key={`${itemTitle(item, index)}-${index}`}>
                {itemImage(item) ? (
                  <img className="adm-preview-quote-photo" src={itemImage(item)} alt="" />
                ) : null}
                <div>
                  <blockquote>{itemText(item) || itemTitle(item, index)}</blockquote>
                  <figcaption>{itemTitle(item, index)}</figcaption>
                </div>
              </figure>
            ))}
          </div>
        ) : null}

        {isMonths && list.length ? (
          <div className="adm-preview-months">
            <div className="adm-preview-month-tabs">
              {list.slice(0, 6).map((item, index) => (
                <span className="adm-preview-month" key={`${item.label}-${index}`}>
                  {item.label}
                </span>
              ))}
            </div>
            {itemImage(list[0]) ? (
              <img className="adm-preview-month-image" src={itemImage(list[0])} alt="" />
            ) : null}
          </div>
        ) : null}

        {isPhotos && list.length ? (
          <div className="adm-preview-photos">
            {list.slice(0, 4).map((item, index) => (
              <figure className="adm-preview-photo" key={`${itemTitle(item, index)}-${index}`}>
                {itemImage(item) ? <img src={itemImage(item)} alt="" /> : null}
                <figcaption>{itemTitle(item, index)}</figcaption>
              </figure>
            ))}
          </div>
        ) : null}

        {!isStats && !isLogos && !isQuotes && !isMonths && !isPhotos && !isHero && list.length ? (
          <div className="adm-preview-cards">
            {list.slice(0, 4).map((item, index) => {
              const imageUrl = itemImage(item);
              const extra = itemExtra(item);
              return (
                <div className="adm-preview-card" key={`${itemTitle(item, index)}-${index}`}>
                  {imageUrl ? (
                    <span
                      className="adm-preview-card-image"
                      style={{ backgroundImage: `url("${imageUrl}")` }}
                    />
                  ) : null}
                  <span className="adm-preview-card-copy">
                    <strong>{itemTitle(item, index)}</strong>
                    {extra && !itemText(item) ? <em>{extra}</em> : null}
                    {itemText(item) ? <span>{itemText(item)}</span> : null}
                    <Progress value={item.progress} />
                  </span>
                </div>
              );
            })}
          </div>
        ) : null}

        {!list.length && !isString && !image && !body && !title ? (
          <p className="adm-preview-empty">Nothing to preview yet. Add content on the left.</p>
        ) : null}

        {section.key === 'promise' || section.key === 'hero' ? (
          <span className="adm-preview-hint">
            Saved changes appear on the public page after you press Save.
          </span>
        ) : null}
      </div>
    </div>
  );
}
