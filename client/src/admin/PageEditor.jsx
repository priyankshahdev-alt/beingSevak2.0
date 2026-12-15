import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from './api';
import { Alert, EmptyState, SkeletonRows, Stamp } from './ui';
import { Field, getPath, setPath } from './fields';
import SectionPreview from './SectionPreview';
import { HOME_DEFAULTS } from '../content/homeDefaults';
import { HOME_SCHEMA } from './schemas/home';
import { MISSION_SCHEMA } from './schemas/mission';
import { ABOUT_SCHEMA, MISSION_VISION_SCHEMA } from './schemas/staticPages';

const PAGE_SCHEMAS = {
  home: HOME_SCHEMA,
  about: ABOUT_SCHEMA,
  'mission-vision': MISSION_VISION_SCHEMA,
};

function savedLabel(dirty, savedAt, version) {
  if (dirty) return 'Unsaved changes';
  if (savedAt) {
    return `Saved ${savedAt.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })}`;
  }
  return `Version ${version}`;
}

export default function PageEditor() {
  const { id } = useParams();

  const [page, setPage] = useState(null);
  const [data, setData] = useState(null);
  const [version, setVersion] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [savedAt, setSavedAt] = useState(null);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError('');

    api(`/api/admin/pages/${id}`)
      .then((result) => {
        if (!alive) return;
        const record = result.page;
        const nextData =
          record.slug === 'home'
            ? { ...HOME_DEFAULTS, ...(record.data || {}) }
            : record.data || {};

        setPage(record);
        setData(nextData);
        setVersion(record.version);
        setDirty(false);
        setSavedAt(null);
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
  }, [id]);

  useEffect(() => {
    if (!page) return;
    const pageSchema = page.kind === 'mission' ? MISSION_SCHEMA : PAGE_SCHEMAS[page.slug];
    if (pageSchema?.sections?.length) {
      setActiveSection(pageSchema.sections[0].key);
    }
  }, [page?.id]);

  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (event) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  function updateField(sectionKey, fieldKey, value) {
    setData((current) => {
      const section = current?.[sectionKey] ?? {};
      return { ...current, [sectionKey]: setPath(section, fieldKey, value) };
    });
    setDirty(true);
  }

  function updateSection(sectionKey, value) {
    setData((current) => ({ ...current, [sectionKey]: value }));
    setDirty(true);
  }

  async function save() {
    setSaving(true);
    setError('');

    try {
      const result = await api(`/api/admin/pages/${id}`, {
        method: 'PUT',
        body: { data, version },
      });

      setPage(result.page);
      setData(result.page.data || {});
      setVersion(result.page.version);
      setDirty(false);
      setSavedAt(new Date());

      // Invalidate the public cache and tell any open public tab to refresh.
      try {
        localStorage.removeItem('bs-content-v1');
        if (typeof BroadcastChannel !== 'undefined') {
          new BroadcastChannel('bs-content').postMessage('refresh');
        }
      } catch {
        // Non-fatal.
      }
    } catch (requestError) {
      if (requestError.status === 409) {
        setError('This page was saved in another tab. Reload to get the latest version before saving.');
      } else {
        setError(requestError.message);
      }
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <>
        <header className="adm-page-head">
          <div>
            <h1>Loading page</h1>
            <p>Fetching the latest content.</p>
          </div>
        </header>
        <div className="adm-card">
          <SkeletonRows rows={5} />
        </div>
      </>
    );
  }

  if (!page) {
    return (
      <>
        <header className="adm-page-head">
          <div>
            <h1>Page not found</h1>
            <p>The record may have been removed.</p>
          </div>
        </header>
        <div className="adm-card">
          <EmptyState icon="fa-file-circle-question" title="Nothing to edit">
            <Link to="/admin/pages">Back to pages</Link>
          </EmptyState>
        </div>
      </>
    );
  }

  const schema = page.kind === 'mission' ? MISSION_SCHEMA : PAGE_SCHEMAS[page.slug] || null;
  const activeSectionData =
    schema?.sections.find((section) => section.key === activeSection) ||
    schema?.sections[0] ||
    null;
  const activeValue = activeSectionData ? data?.[activeSectionData.key] : null;

  return (
    <>
      <header className="adm-page-head">
        <div>
          <div className="adm-editor-title-row">
            <h1>{page.title}</h1>
            <Stamp status={page.status} at={page.updatedAt} />
          </div>
          <p>
            <span className="adm-mono">{page.path}</span>
            <span className="adm-dot-sep" aria-hidden="true" />
            {schema ? 'Edit every section below.' : 'Imported page.'}
          </p>
        </div>
        <Link to="/admin/pages" className="adm-btn adm-btn-quiet">
          Back to pages
        </Link>
      </header>

      <div className="adm-editor-bar">
        <span className={`adm-editor-state${dirty ? ' is-dirty' : ''}`}>
          {savedLabel(dirty, savedAt, version)}
        </span>
        <div className="adm-editor-bar-actions">
          <a className="adm-btn adm-btn-quiet" href={page.path} target="_blank" rel="noreferrer">
            View page
          </a>
          <button
            type="button"
            className="adm-btn"
            onClick={save}
            disabled={!dirty || saving}
          >
            {saving ? 'Saving…' : 'Save changes'}
          </button>
        </div>
      </div>

      {error ? (
        <div style={{ marginBottom: 16 }}>
          <Alert tone="error" icon="fa-triangle-exclamation">
            {error}
          </Alert>
        </div>
      ) : null}

      {!schema ? (
        <div className="adm-card adm-card-body">
          <Alert tone="info" icon="fa-hammer">
            This {page.kind} page is imported and linked, but its editor is still being built.
            Home is editable now; mission pages are next.
          </Alert>
        </div>
      ) : (
        <div className="adm-editor-split">
          <div className="adm-editor-form">
            <nav className="adm-editor-index" aria-label="Jump to a section">
              {schema.sections.map((section) => (
                <a
                  key={section.key}
                  href={`#section-${section.key}`}
                  onClick={() => {
                    setActiveSection(section.key);
                    document.querySelectorAll('.adm-editor-section').forEach((element) => {
                      element.open = false;
                    });
                    const element = document.getElementById(`section-${section.key}`);
                    if (element) element.open = true;
                  }}
                >
                  {section.label}
                </a>
              ))}
            </nav>

            <div className="adm-editor-sections">
            {schema.sections.map((section, index) => (
              <details
                className="adm-editor-section"
                id={`section-${section.key}`}
                key={section.key}
                open={index === 0}
                onToggle={(event) => {
                  if (!event.currentTarget.open) return;
                  setActiveSection(section.key);
                  document.querySelectorAll('.adm-editor-section').forEach((element) => {
                    if (element !== event.currentTarget) element.open = false;
                  });
                }}
              >
                <summary>
                  <span className="adm-editor-summary">
                    <span className="adm-editor-section-title">{section.label}</span>
                    <span className="adm-editor-section-desc">{section.description}</span>
                  </span>
                  <i className="fa-solid fa-chevron-down adm-editor-chevron" aria-hidden="true" />
                </summary>

                <div className="adm-editor-fields">
                  {section.fields.map((field) => {
                    const rootList = field.key === '__root';
                    return (
                      <Field
                        key={field.key}
                        field={field}
                        value={
                          rootList
                            ? data?.[section.key]
                            : getPath(data?.[section.key] ?? {}, field.key)
                        }
                        onChange={(value) =>
                          rootList
                            ? updateSection(section.key, value)
                            : updateField(section.key, field.key, value)
                        }
                        idPrefix={section.key}
                      />
                    );
                  })}
                </div>
              </details>
            ))}
            </div>
          </div>

          <aside className="adm-preview-pane" aria-label="Live preview">
            <div className="adm-preview-head">
              <span>Live preview</span>
              <span className="adm-preview-section">{activeSectionData?.label || ''}</span>
            </div>
            <SectionPreview
              section={activeSectionData}
              value={activeValue}
              pageTitle={page.title}
            />
            <p className="adm-preview-note">Draft preview. Press Save to publish it.</p>
          </aside>
        </div>
      )}
    </>
  );
}
