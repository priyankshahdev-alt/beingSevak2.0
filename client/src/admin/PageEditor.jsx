import { useEffect, useMemo, useState } from 'react';
import { Link, useOutletContext, useParams, useSearchParams } from 'react-router-dom';
import { api } from './api';
import { Alert, EmptyState, SkeletonRows } from './ui';
import { Field, findAltField, getPath, groupedAltKeys, setPath } from './fields';
import PreviewFrame from './PreviewFrame';
import { ConfirmDialog, Modal } from './Modal';
import { useToast } from './Toast';
import { HOME_DEFAULTS } from '../content/homeDefaults';
import { firstSectionKey, schemaForPage, sectionFor } from './schemas';
import { relativeTime } from './format';

function normalizeData(page) {
  if (!page) return {};
  return page.slug === 'home'
    ? { ...HOME_DEFAULTS, ...(page.data || {}) }
    : page.data || {};
}

export default function PageEditor() {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { setDirtyGuard, reloadPages, requestNavigate } = useOutletContext() || {};
  const toast = useToast();

  const [page, setPage] = useState(null);
  const [data, setData] = useState(null);
  const [versions, setVersions] = useState([]);
  const [version, setVersion] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [savedAt, setSavedAt] = useState(null);
  const [showDiscard, setShowDiscard] = useState(false);
  const [restoreTarget, setRestoreTarget] = useState(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  const schema = schemaForPage(page);
  const sections = schema?.sections || [];
  const requestedSection = searchParams.get('section') || '';
  const activeSection = sectionFor(schema, requestedSection);
  const activeIndex = activeSection
    ? sections.findIndex((section) => section.key === activeSection.key)
    : -1;

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError('');

    api(`/api/admin/pages/${id}`)
      .then((result) => {
        if (!alive) return;
        setPage(result.page);
        setData(normalizeData(result.page));
        setVersions(result.versions || []);
        setVersion(result.page.version);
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
    setDirtyGuard?.(dirty);
    return () => setDirtyGuard?.(false);
  }, [dirty, setDirtyGuard]);

  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (event) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const headerTitle = schema && activeSection ? activeSection.label : page?.title || 'Page';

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

  function goToSection(key) {
    const next = new URLSearchParams(searchParams);
    next.set('section', key);
    setSearchParams(next, { replace: true });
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
      setData(normalizeData(result.page));
      setVersion(result.page.version);
      setDirty(false);
      setSavedAt(new Date());
      reloadPages?.();

      api(`/api/admin/pages/${id}`)
        .then((fresh) => setVersions(fresh.versions || []))
        .catch(() => {});

      try {
        localStorage.removeItem('bs-content-v1');
        if (typeof BroadcastChannel !== 'undefined') {
          new BroadcastChannel('bs-content').postMessage('refresh');
        }
      } catch {
        // Non-fatal.
      }

      toast({
        title: 'Changes published',
        text: `${result.page.title} is live on the website.`,
      });
    } catch (requestError) {
      const message =
        requestError.status === 409
          ? 'This page was saved in another tab. Reload to get the latest version before saving.'
          : requestError.message;
      setError(message);
      toast({ title: 'Could not publish', text: message, tone: 'error' });
    } finally {
      setSaving(false);
    }
  }

  function discard() {
    setData(normalizeData(page));
    setDirty(false);
    setShowDiscard(false);
    toast({ title: 'Changes discarded', tone: 'info' });
  }

  function restore() {
    if (!restoreTarget) return;
    setData(restoreTarget.data || {});
    setDirty(true);
    setRestoreTarget(null);
    toast({
      title: `Version ${restoreTarget.version} loaded`,
      text: 'Review the draft, then save to publish it.',
      tone: 'info',
    });
  }

  if (loading) {
    return (
      <>
        <header className="adm-page-head">
          <div>
            <span className="studio-eyebrow">Loading</span>
            <h1>Opening page…</h1>
            <p>Fetching the latest published content.</p>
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
            <span className="studio-eyebrow">Not found</span>
            <h1>Page unavailable</h1>
            <p>The record may have been removed or archived.</p>
          </div>
        </header>
        <div className="adm-card">
          <EmptyState icon="fa-file-circle-question" title="Nothing to edit">
            <Link to="/admin/pages">Back to all pages</Link>
          </EmptyState>
        </div>
      </>
    );
  }

  const statusPill = dirty ? (
    <span className="studio-pill is-dirty">
      <span className="dot" /> Unsaved changes
    </span>
  ) : page.status === 'draft' ? (
    <span className="studio-pill is-dirty">
      <span className="dot" /> Draft
    </span>
  ) : (
    <span className="studio-pill is-live">
      <span className="dot" /> Published
    </span>
  );

  const previousSection = activeIndex > 0 ? sections[activeIndex - 1] : null;
  const nextSection =
    activeIndex >= 0 && activeIndex < sections.length - 1 ? sections[activeIndex + 1] : null;
  const altKeys = activeSection ? groupedAltKeys(activeSection.fields) : new Set();

  const header = (
    <header className="studio-editor-head">
      <div className="studio-breadcrumb">
        <Link to="/admin" onClick={(event) => requestNavigate?.('/admin', event)}>
          Dashboard
        </Link>
        <i className="fa-solid fa-chevron-right" aria-hidden="true" />
        <Link
          to={`/admin/pages/${page.id}`}
        >
          {page.title}
        </Link>
        {activeSection ? (
          <>
            <i className="fa-solid fa-chevron-right" aria-hidden="true" />
            <span>{activeSection.label}</span>
          </>
        ) : null}
      </div>

      <div className="studio-editor-title-row">
        <div className="studio-editor-title-left">
          <h1>{headerTitle}</h1>
          {statusPill}
        </div>

        <div className="studio-editor-actions">
          <button
            type="button"
            className="adm-btn adm-btn-quiet studio-preview-mobile-btn"
            onClick={() => setPreviewOpen(true)}
          >
            <i className="fa-solid fa-eye" aria-hidden="true" />
            Preview
          </button>
          <a
            className="adm-btn adm-btn-quiet"
            href={page.path}
            target="_blank"
            rel="noreferrer"
            title="View live page"
          >
            <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
            View page
          </a>
          <button
            type="button"
            className="adm-btn adm-btn-quiet"
            onClick={() => setShowDiscard(true)}
            disabled={!dirty}
          >
            Discard
          </button>
          <button type="button" className="adm-btn" onClick={save} disabled={!dirty || saving}>
            <i className="fa-solid fa-bolt" aria-hidden="true" />
            {saving ? 'Publishing…' : 'Save & publish'}
          </button>
        </div>
      </div>
    </header>
  );

  if (!schema) {
    return (
      <>
        {header}
        {error ? (
          <div style={{ marginBottom: 16 }}>
            <Alert tone="error" icon="fa-triangle-exclamation">
              {error}
            </Alert>
          </div>
        ) : null}
        <div className="studio-no-editor">
          <span className="studio-eyebrow">Linked page</span>
          <h2>This page is published, but its editor is not built yet.</h2>
          <p className="studio-hint">
            The page is live at <span className="adm-mono">{page.path}</span>. This admin can
            already edit Home, all mission pages, About and Mission / Vision. The remaining
            imported pages keep their current live content.
          </p>
          <div style={{ display: 'flex', gap: 8, marginTop: 18, flexWrap: 'wrap' }}>
            <a className="adm-btn adm-btn-quiet" href={page.path} target="_blank" rel="noreferrer">
              <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" /> View live
              page
            </a>
            <Link className="adm-btn adm-btn-quiet" to="/admin/pages">
              All pages
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {header}

      {error ? (
        <div style={{ marginBottom: 16 }}>
          <Alert tone="error" icon="fa-triangle-exclamation">
            {error}
          </Alert>
        </div>
      ) : null}

      <div className="studio-editor-grid">
        <div className="studio-editor-left">
          <section className="studio-form-card" aria-labelledby="studio-section-title">
            <div className="studio-form-intro">
              <span className="studio-eyebrow">Section content</span>
              <h2 id="studio-section-title">{activeSection?.label}</h2>
              <p>{activeSection?.description}</p>

              <div className="adm-field studio-section-select" style={{ marginTop: 16 }}>
                <label className="adm-label" htmlFor="studio-section-picker">
                  Editing section
                </label>
                <select
                  id="studio-section-picker"
                  className="adm-input"
                  value={activeSection?.key || firstSectionKey(schema)}
                  onChange={(event) => goToSection(event.target.value)}
                >
                  {sections.map((section, index) => (
                    <option value={section.key} key={section.key}>
                      {index + 1}. {section.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="studio-fields">
              {activeSection?.fields.map((field) => {
                if (altKeys.has(field.key)) return null;

                const rootList = field.key === '__root';
                const sectionData = data?.[activeSection.key] ?? {};
                const altField =
                  field.type === 'image'
                    ? findAltField(activeSection.fields, field.key)
                    : null;

                return (
                  <Field
                    key={field.key}
                    field={field}
                    value={
                      rootList ? data?.[activeSection.key] : getPath(sectionData, field.key)
                    }
                    onChange={(value) =>
                      rootList
                        ? updateSection(activeSection.key, value)
                        : updateField(activeSection.key, field.key, value)
                    }
                    idPrefix={activeSection.key}
                    alt={
                      altField
                        ? {
                            field: altField,
                            value: getPath(sectionData, altField.key) || '',
                            onChange: (value) =>
                              updateField(activeSection.key, altField.key, value),
                          }
                        : null
                    }
                  />
                );
              })}
            </div>

            <div className="studio-form-foot">
              <span className="studio-hint">
                {dirty
                  ? 'You have unpublished edits. Save to push them live.'
                  : savedAt
                    ? `Saved at ${savedAt.toLocaleTimeString('en-IN', {
                        hour: '2-digit',
                        minute: '2-digit',
                        hour12: false,
                      })}.`
                    : `Live since ${relativeTime(page.updatedAt)}.`}
              </span>
              <button type="button" className="adm-btn" onClick={save} disabled={!dirty || saving}>
                <i className="fa-solid fa-bolt" aria-hidden="true" />
                {saving ? 'Publishing…' : 'Save & publish'}
              </button>
            </div>

            {sections.length > 1 ? (
              <div className="studio-section-nav">
                <span className="studio-section-nav-count">
                  Section {activeIndex + 1} of {sections.length}
                </span>
                <div className="studio-section-nav-buttons">
                  <button
                    type="button"
                    className="adm-btn adm-btn-quiet"
                    disabled={!previousSection}
                    onClick={() => previousSection && goToSection(previousSection.key)}
                  >
                    <i className="fa-solid fa-arrow-left" aria-hidden="true" />
                    Previous
                  </button>
                  <button
                    type="button"
                    className="adm-btn adm-btn-quiet"
                    disabled={!nextSection}
                    onClick={() => nextSection && goToSection(nextSection.key)}
                  >
                    Next
                    <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : null}
          </section>

          <section className="studio-version-card" aria-labelledby="studio-versions">
            <div className="studio-version-head">
              <h2 id="studio-versions">Version history</h2>
              <span className="studio-list-count">
                {versions.length ? `${versions.length} earlier` : 'No earlier versions'}
              </span>
            </div>

            <div className="studio-version-list">
              <div className="studio-version-row">
                <span className="studio-version-badge">v{page.version}</span>
                <div className="studio-version-main">
                  <div className="studio-version-title">
                    Current version
                    <span className="studio-pill is-live">
                      <span className="dot" /> Live
                    </span>
                  </div>
                  <div className="studio-version-meta">
                    {relativeTime(page.updatedAt)} · published from this page
                  </div>
                </div>
              </div>

              {versions.slice(0, 6).map((entry) => (
                <div className="studio-version-row" key={entry.id}>
                  <span className="studio-version-badge">v{entry.version}</span>
                  <div className="studio-version-main">
                    <div className="studio-version-title">Saved snapshot</div>
                    <div className="studio-version-meta">
                      {relativeTime(entry.createdAt)}
                      {entry.createdBy ? ` · ${entry.createdBy}` : ''}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="adm-btn adm-btn-quiet"
                    onClick={() => setRestoreTarget(entry)}
                  >
                    Restore
                  </button>
                </div>
              ))}

              {!versions.length ? (
                <div className="studio-version-row">
                  <div className="studio-version-main">
                    <div className="studio-version-title">No earlier snapshots yet</div>
                    <div className="studio-version-meta">
                      Every save keeps the previous version here automatically.
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </section>
        </div>

        <aside className="studio-preview-pane" aria-label="Live preview">
          <PreviewFrame
            page={page}
            schema={schema}
            data={data}
            activeSectionKey={activeSection?.key}
          />
        </aside>
      </div>

      <ConfirmDialog
        open={showDiscard}
        eyebrow="Unsaved changes"
        title="Discard these changes?"
        confirmLabel="Discard changes"
        tone="danger"
        onClose={() => setShowDiscard(false)}
        onConfirm={discard}
      >
        <p>
          The editor will go back to the last published version of <strong>{page.title}</strong>.
          This cannot be undone.
        </p>
      </ConfirmDialog>

      <ConfirmDialog
        open={Boolean(restoreTarget)}
        eyebrow="Version history"
        title={`Load version ${restoreTarget?.version || ''}?`}
        confirmLabel="Load version"
        onClose={() => setRestoreTarget(null)}
        onConfirm={restore}
      >
        <p>
          This replaces the editor draft with that snapshot. You can still review it and choose
          whether to publish.
        </p>
      </ConfirmDialog>

      <Modal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title="Draft preview"
        size="preview"
      >
        <PreviewFrame
          page={page}
          schema={schema}
          data={data}
          activeSectionKey={activeSection?.key}
          initialDevice="mobile"
        />
      </Modal>
    </>
  );
}
