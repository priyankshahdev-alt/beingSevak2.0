import { useMemo, useState } from 'react';

const IMAGE_RE = /\.(png|jpe?g|webp|gif|avif|svg)(\?|$)/i;

function asImage(value) {
  if (typeof value !== 'string' || !value) return '';
  return IMAGE_RE.test(value) || value.includes('res.cloudinary.com') ? value : '';
}

function pick(value, keys) {
  if (!value || typeof value !== 'object') return '';
  for (const key of keys) {
    const entry = value[key];
    if (typeof entry === 'string' && entry.trim()) return entry.trim();
  }
  return '';
}

function titleFor(value, section) {
  if (typeof value === 'string') return value;
  const combined = [
    pick(value, ['titleLead']),
    pick(value, ['titleMid']),
    pick(value, ['titleAccent']),
  ]
    .filter(Boolean)
    .join(' ');
  return (
    combined ||
    pick(value, ['title', 'heading', 'name', 'label', 'giveTitle', 'missionTitle', 'visionTitle']) ||
    section?.label ||
    ''
  );
}

function bodyFor(value) {
  return pick(value, [
    'paragraph',
    'description',
    'text',
    'missionText',
    'visionText',
    'lead',
    'body',
    'bio',
    'blurb',
    'giveText',
    'subtitle',
    'message',
  ]);
}

function eyebrowFor(value) {
  return pick(value, ['eyebrow', 'tag', 'kicker', 'category', 'badge.label']);
}

function imageFor(value) {
  if (!value) return '';
  if (typeof value === 'string') return asImage(value);
  if (Array.isArray(value)) {
    for (const item of value) {
      const image = imageFor(item);
      if (image) return image;
    }
    return '';
  }
  if (typeof value === 'object') {
    for (const key of ['image', 'src', 'photo', 'logo', 'bgImage', 'backgroundImage', 'thumbnail']) {
      const image = asImage(value[key]);
      if (image) return image;
    }
    for (const item of Object.values(value)) {
      const image = imageFor(item);
      if (image) return image;
    }
  }
  return '';
}

function listFor(value) {
  if (Array.isArray(value)) return value;
  if (!value || typeof value !== 'object') return [];
  for (const key of [
    'items',
    'cards',
    'slides',
    'photos',
    'stats',
    'values',
    'testimonials',
    'features',
    'steps',
    'initiatives',
    'pillars',
    'months',
    'partners',
    'logos',
  ]) {
    if (Array.isArray(value[key])) return value[key];
  }
  for (const item of Object.values(value)) {
    if (Array.isArray(item)) return item;
  }
  return [];
}

function itemTitle(item, index) {
  if (typeof item === 'string') return item;
  return (
    pick(item, ['title', 'name', 'label', 'heading', 'month', 'alt', 'value']) ||
    `Item ${index + 1}`
  );
}

function itemText(item) {
  return pick(item, ['text', 'description', 'blurb', 'quote', 'message', 'role', 'raised', 'funded']);
}

function itemExtra(item) {
  return pick(item, ['value', 'number', 'percent', 'icon']);
}

function isHeroSection(key, value, list) {
  if (/hero|banner/i.test(key)) return true;
  return Boolean(imageFor(value) && !list.length);
}

function SectionBlock({ section, value, active }) {
  const list = listFor(value);
  const title = titleFor(value, section);
  const body = bodyFor(value);
  const image = imageFor(value);
  const eyebrow = eyebrowFor(value);

  const isStats =
    list.length > 0 &&
    list.every(
      (item) =>
        item &&
        typeof item === 'object' &&
        typeof item.value === 'string' &&
        typeof item.label === 'string' &&
        !imageFor(item),
    );

  const isLogos =
    section?.key === 'partners' ||
    (list.length > 0 && list.every((item) => typeof item === 'string' && asImage(item)));

  const isQuotes = section?.key === 'testimonials' || section?.key === 'celebrityNotes';

  return (
    <section className={`studio-mock-section${active ? ' is-active' : ''}`}>
      {eyebrow ? <div className="studio-mock-kicker">{eyebrow}</div> : null}

      {isStats ? (
        <>
          {title ? <h3>{title}</h3> : null}
          <div className="studio-mock-stats">
            {list.slice(0, 3).map((item, index) => (
              <div className="studio-mock-stat" key={`${item.label}-${index}`}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </>
      ) : isLogos ? (
        <>
          {title ? <h3>{title}</h3> : null}
          <div className="studio-mock-logo-strip">
            {list.slice(0, 6).map((item, index) => (
              <span key={`${item}-${index}`}>{asImage(item) ? 'Logo' : item}</span>
            ))}
          </div>
        </>
      ) : isQuotes ? (
        <>
          {title ? <h3>{title}</h3> : null}
          {list.slice(0, 2).map((item, index) => (
            <div className="studio-mock-quote" key={`${itemTitle(item, index)}-${index}`}>
              {itemText(item) || itemTitle(item, index)}
              <span>
                {itemTitle(item, index)}
                {item.role ? ` · ${item.role}` : ''}
              </span>
            </div>
          ))}
        </>
      ) : list.length ? (
        <>
          {title ? <h3>{title}</h3> : null}
          {body ? <p>{body}</p> : null}
          <div className="studio-mock-grid">
            {list.slice(0, 3).map((item, index) => {
              const cardImage = imageFor(item);
              const extra = itemExtra(item);
              return (
                <article className="studio-mock-card" key={`${itemTitle(item, index)}-${index}`}>
                  {cardImage ? (
                    <div
                      className="studio-mock-card-img"
                      style={{ backgroundImage: `url("${cardImage}")` }}
                    />
                  ) : null}
                  <div className="studio-mock-card-body">
                    {extra && !itemText(item) ? (
                      <div className="studio-mock-kicker">{extra}</div>
                    ) : null}
                    <h4>{itemTitle(item, index)}</h4>
                    {itemText(item) ? <p>{itemText(item)}</p> : null}
                  </div>
                </article>
              );
            })}
          </div>
        </>
      ) : (
        <>
          {title ? <h3>{title}</h3> : null}
          {body ? <p>{body}</p> : null}
          {!title && !body ? <p>Add content in the editor to see it here.</p> : null}
        </>
      )}

      {image && !list.length && !isStats ? (
        <div
          className="studio-mock-card-img"
          style={{ backgroundImage: `url("${image}")`, height: 150, marginTop: 12, borderRadius: 8 }}
        />
      ) : null}
    </section>
  );
}

function HeroBlock({ section, value, active }) {
  const list = listFor(value);
  const lead =
    list.find(
      (item) =>
        item &&
        typeof item === 'object' &&
        !(item.value && item.label) &&
        (imageFor(item) || item.title || item.heading || item.name),
    ) || null;
  const source = lead || value;
  const image = imageFor(source) || imageFor(value);
  const title = titleFor(source, section);
  const body = bodyFor(source) || bodyFor(value);
  const eyebrow = eyebrowFor(source) || eyebrowFor(value);
  const cta =
    pick(source, ['buttonLabel', 'ctaLabel', 'primaryLabel']) ||
    pick(value, ['buttonLabel', 'ctaLabel', 'primaryLabel']) ||
    'Know more';
  const statList = list.filter(
    (item) =>
      item &&
      typeof item === 'object' &&
      typeof item.value === 'string' &&
      typeof item.label === 'string' &&
      !imageFor(item),
  );

  return (
    <section
      className={`studio-mock-hero${image ? ' has-image' : ''}${
        active ? ' studio-mock-section is-active' : ''
      }`}
      style={image ? { backgroundImage: `url("${image}")` } : undefined}
    >
      {eyebrow ? <div className="studio-mock-eyebrow">{eyebrow}</div> : null}
      <h2>{title}</h2>
      {body ? <p>{body}</p> : null}
      <span className="studio-mock-hero-cta">{cta}</span>
      {statList.length > 2 ? (
        <div className="studio-mock-stats" style={{ marginTop: 16, maxWidth: 380 }}>
          {statList.slice(0, 3).map((item, index) => (
            <div className="studio-mock-stat" key={index}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}

export default function PreviewFrame({
  page,
  schema,
  data,
  activeSectionKey,
  initialDevice = 'desktop',
}) {
  const [device, setDevice] = useState(initialDevice);
  const [frameKey, setFrameKey] = useState(0);

  const sections = schema?.sections || [];
  const activeSection =
    sections.find((section) => section.key === activeSectionKey) || sections[0] || null;

  const { contextHero, activeBlock, contextBlocks } = useMemo(() => {
    if (!activeSection) {
      return { contextHero: null, activeBlock: null, contextBlocks: [] };
    }

    const activeIndex = sections.findIndex((section) => section.key === activeSection.key);
    const hero =
      activeIndex > 0
        ? sections
            .slice(0, activeIndex)
            .find((section) =>
              isHeroSection(section.key, data?.[section.key], listFor(data?.[section.key])),
            ) || null
        : null;

    const rest = sections
      .slice(activeIndex + 1)
      .filter((section) => {
        const value = data?.[section.key];
        return Boolean(
          (typeof value === 'string' && value.trim()) ||
            imageFor(value) ||
            titleFor(value, section) ||
            bodyFor(value) ||
            listFor(value).length,
        );
      })
      .slice(0, 2);

    return { contextHero: hero, activeBlock: activeSection, contextBlocks: rest };
  }, [sections, activeSection, data]);

  const activeValue = data?.[activeBlock?.key];
  const renderActiveAsHero = activeBlock
    ? isHeroSection(activeBlock.key, activeValue, listFor(activeValue))
    : false;

  return (
    <div className={`studio-preview-card is-${device}`}>
      <div className="studio-preview-toolbar">
        <div className="studio-device-tabs" role="tablist" aria-label="Preview size">
          <button
            type="button"
            className={`studio-device-tab${device === 'desktop' ? ' is-active' : ''}`}
            onClick={() => setDevice('desktop')}
          >
            <i className="fa-solid fa-display" aria-hidden="true" /> Desktop
          </button>
          <button
            type="button"
            className={`studio-device-tab${device === 'tablet' ? ' is-active' : ''}`}
            onClick={() => setDevice('tablet')}
          >
            <i className="fa-solid fa-tablet-screen-button" aria-hidden="true" /> Tablet
          </button>
          <button
            type="button"
            className={`studio-device-tab${device === 'mobile' ? ' is-active' : ''}`}
            onClick={() => setDevice('mobile')}
          >
            <i className="fa-solid fa-mobile-screen" aria-hidden="true" /> Mobile
          </button>
        </div>

        <span className="studio-preview-live">
          <span className="dot" /> Draft preview
        </span>

        <button
          type="button"
          className="studio-preview-reload"
          aria-label="Refresh preview"
          onClick={() => setFrameKey((value) => value + 1)}
        >
          <i className="fa-solid fa-arrow-rotate-right" aria-hidden="true" />
        </button>
      </div>

      <div className="studio-browser">
        <div className="studio-browser-bar">
          <span className="studio-browser-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="studio-browser-url">{page?.path || '/preview'}</span>
        </div>

        <div className="studio-preview-stage">
          <div className="studio-mock" key={frameKey}>
            <div className="studio-mock-nav">
              <div className="studio-mock-brand">
                <span className="studio-mock-logo">BS</span>
                <span className="studio-mock-brand-name">
                  Being Sevak
                  <span>Charitable Trust</span>
                </span>
              </div>
              <div className="studio-mock-links">
                <span>Home</span>
                <span>About</span>
                <span>Missions</span>
                <span>Get involved</span>
              </div>
              <span className="studio-mock-cta">Donate</span>
            </div>

            {contextHero ? (
              <HeroBlock
                section={contextHero}
                value={data?.[contextHero.key]}
                active={false}
              />
            ) : null}

            {activeBlock ? (
              renderActiveAsHero ? (
                <HeroBlock section={activeBlock} value={activeValue} active />
              ) : (
                <SectionBlock section={activeBlock} value={activeValue} active />
              )
            ) : (
              <section className="studio-mock-section is-active">
                <h3>{page?.title || 'Page preview'}</h3>
                <p>This page does not have an editor schema yet.</p>
              </section>
            )}

            {contextBlocks.map((section) => (
              <SectionBlock
                key={section.key}
                section={section}
                value={data?.[section.key]}
                active={false}
              />
            ))}

            <div className="studio-mock-footer">
              <span>Being Sevak Charitable Trust</span>
              <span>beingsevak.org</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
