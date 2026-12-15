import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { api } from './api';
import { ConfirmDialog } from './Modal';
import { schemaForPage } from './schemas';

const PAGE_GROUPS = [
  { kind: 'home', label: 'Home page', icon: 'fa-house' },
  { kind: 'mission', label: 'Missions', icon: 'fa-hand-holding-heart' },
  { kind: 'static', label: 'Pages & trust', icon: 'fa-file-lines' },
  { kind: 'impact', label: 'Impact stories', icon: 'fa-seedling' },
  { kind: 'involved', label: 'Get involved', icon: 'fa-people-group' },
  { kind: 'legal', label: 'Legal', icon: 'fa-scale-balanced' },
];

function initialsFor(user) {
  return (user.name || user.email || 'A')
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function pageIcon(kind) {
  return PAGE_GROUPS.find((group) => group.kind === kind)?.icon || 'fa-file-lines';
}

export default function AdminShell({ user, onUserChange, onSignedOut }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [navOpen, setNavOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [pages, setPages] = useState([]);
  const [pagesLoading, setPagesLoading] = useState(true);
  const [pendingTo, setPendingTo] = useState(null);
  const guard = useRef({ dirty: false });

  const loadPages = useCallback(async () => {
    try {
      const result = await api('/api/admin/pages');
      setPages(result.pages || []);
    } catch {
      setPages([]);
    } finally {
      setPagesLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPages();
  }, [loadPages]);

  useEffect(() => {
    setNavOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = navOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [navOpen]);

  const activePageId = useMemo(() => {
    const match = location.pathname.match(/^\/admin\/pages\/([0-9a-f-]{36})/i);
    return match?.[1] || '';
  }, [location.pathname]);

  const activePage = pages.find((page) => page.id === activePageId) || null;
  const activeSchema = schemaForPage(activePage);
  const search = new URLSearchParams(location.search);
  const requestedSection = search.get('section') || '';
  const activeSection =
    activeSchema?.sections.find((section) => section.key === requestedSection) ||
    activeSchema?.sections?.[0] ||
    null;

  const topTitle = useMemo(() => {
    if (location.pathname === '/admin/activity') return 'Activity';
    if (location.pathname === '/admin/pages') return 'Pages';
    if (location.pathname.startsWith('/admin/account/password')) return 'Password';
    if (activePage) return activeSection?.label || activePage.title;
    return 'Content Studio';
  }, [location.pathname, activePage, activeSection]);

  useEffect(() => {
    document.title = `${topTitle} · Being Sevak Studio`;
  }, [topTitle]);

  const requestNavigate = useCallback((to, event) => {
    if (!guard.current.dirty) return true;
    event?.preventDefault();
    setPendingTo(to);
    return false;
  }, []);

  const registerDirtyGuard = useCallback((dirty) => {
    guard.current.dirty = dirty;
  }, []);

  async function signOut() {
    setSigningOut(true);
    try {
      await api('/api/admin/logout', { method: 'POST' });
    } catch {
      // The cookie is cleared when the API can be reached; sign out locally too.
    } finally {
      onSignedOut();
    }
  }

  const outletContext = {
    user,
    onUserChange,
    pages,
    reloadPages: loadPages,
    setDirtyGuard: registerDirtyGuard,
    requestNavigate,
  };

  function renderPageItem(page) {
    const isActive = page.id === activePageId;
    const schema = schemaForPage(page);
    const sections = schema?.sections || [];
    const currentSectionKey = isActive
      ? requestedSection || sections[0]?.key || ''
      : '';

    return (
      <div key={page.id}>
        <Link
          to={`/admin/pages/${page.id}`}
          className={`adm-nav-item${isActive ? ' is-active' : ''}`}
          onClick={(event) => {
            if (!isActive) requestNavigate(`/admin/pages/${page.id}`, event);
          }}
        >
          <i className={`fa-solid ${pageIcon(page.kind)}`} aria-hidden="true" />
          <span
            style={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              minWidth: 0,
            }}
          >
            {page.title}
          </span>
        </Link>

        {isActive && sections.length ? (
          <div className="studio-nav-sub">
            {sections.map((section) => (
              <Link
                key={section.key}
                to={`/admin/pages/${page.id}?section=${section.key}`}
                className={`studio-nav-section${
                  section.key === currentSectionKey ? ' is-active' : ''
                }`}
              >
                {section.label}
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="adm">
      <div className="adm-shell">
        <a className="adm-skip" href="#adm-content">
          Skip to content
        </a>

        <aside className={`adm-sidebar${navOpen ? ' is-open' : ''}`}>
          <div className="adm-sidebar-head">
            <Link to="/admin" className="adm-brand" onClick={(event) => requestNavigate('/admin', event)}>
              <img
                className="studio-brand-tile"
                src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246326/Beingsevak/logo11.webp"
                alt=""
              />
              <div className="adm-brand-copy">
                <span className="adm-brand-name">Being Sevak</span>
                <span className="adm-brand-role">Content Studio</span>
              </div>
            </Link>
            <button
              type="button"
              className="adm-icon-btn adm-sidebar-close"
              onClick={() => setNavOpen(false)}
              aria-label="Close menu"
            >
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>
          </div>

          <nav className="adm-nav" aria-label="Admin">
            <div className="adm-nav-group">
              <span className="adm-nav-label">Workspace</span>
              <Link
                to="/admin"
                className={`adm-nav-item${location.pathname === '/admin' ? ' is-active' : ''}`}
                onClick={(event) => requestNavigate('/admin', event)}
              >
                <i className="fa-solid fa-gauge-high" aria-hidden="true" />
                Dashboard
              </Link>
              <Link
                to="/admin/activity"
                className={`adm-nav-item${location.pathname === '/admin/activity' ? ' is-active' : ''}`}
                onClick={(event) => requestNavigate('/admin/activity', event)}
              >
                <i className="fa-solid fa-clock-rotate-left" aria-hidden="true" />
                Activity
              </Link>
              <Link
                to="/admin/pages"
                className={`adm-nav-item${location.pathname === '/admin/pages' ? ' is-active' : ''}`}
                onClick={(event) => requestNavigate('/admin/pages', event)}
              >
                <i className="fa-solid fa-layer-group" aria-hidden="true" />
                All pages
              </Link>
            </div>

            {PAGE_GROUPS.map((group) => {
              const groupPages = pages.filter((page) => page.kind === group.kind);
              if (!groupPages.length) return null;

              return (
                <div className="adm-nav-group" key={group.kind}>
                  <span className="adm-nav-label">{group.label}</span>
                  {groupPages.map(renderPageItem)}
                </div>
              );
            })}

            {pagesLoading ? (
              <div className="adm-nav-group">
                <span className="adm-nav-label">Loading</span>
                <span className="studio-nav-section">Fetching pages…</span>
              </div>
            ) : null}

            <div className="adm-nav-group">
              <span className="adm-nav-label">Settings</span>
              <Link
                to="/admin/account/password"
                className={`adm-nav-item${
                  location.pathname === '/admin/account/password' ? ' is-active' : ''
                }`}
                onClick={(event) => requestNavigate('/admin/account/password', event)}
              >
                <i className="fa-solid fa-key" aria-hidden="true" />
                Password
              </Link>
            </div>
          </nav>

          <div className="adm-sidebar-foot">
            <a className="studio-view-live" href="/" target="_blank" rel="noreferrer">
              <span>
                <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" /> View live
                website
              </span>
              <i className="fa-solid fa-chevron-right" aria-hidden="true" />
            </a>

            <div className="adm-account">
              <span className="adm-avatar" aria-hidden="true">
                {initialsFor(user)}
              </span>
              <div className="adm-account-copy">
                <span className="adm-account-email">{user.email}</span>
                <span className="adm-account-role">Administrator</span>
              </div>
              <button
                type="button"
                className="studio-account-action"
                onClick={signOut}
                disabled={signingOut}
                aria-label="Sign out"
                title="Sign out"
              >
                <i className="fa-solid fa-arrow-right-from-bracket" aria-hidden="true" />
              </button>
            </div>
          </div>
        </aside>

        {navOpen ? (
          <button
            type="button"
            className="adm-overlay"
            aria-label="Close menu"
            onClick={() => setNavOpen(false)}
          />
        ) : null}

        <div className="adm-main">
          <header className="adm-topbar">
            <button
              type="button"
              className="adm-icon-btn adm-menu-btn"
              onClick={() => setNavOpen(true)}
              aria-label="Open menu"
              aria-expanded={navOpen}
            >
              <i className="fa-solid fa-bars" aria-hidden="true" />
            </button>
            <span className="adm-topbar-title">{topTitle}</span>
            <span className="adm-topbar-spacer" />
            <a className="adm-topbar-link" href="/" target="_blank" rel="noreferrer" title="Open site">
              <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
            </a>
          </header>

          {user.mustChangePassword ? (
            <div className="adm-banner" role="status">
              <span>You are using the temporary password. Change it to keep this admin secure.</span>
              <Link to="/admin/account/password">Change password</Link>
            </div>
          ) : null}

          <main className="adm-page" id="adm-content">
            <Outlet context={outletContext} />
          </main>
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(pendingTo)}
        eyebrow="Unsaved changes"
        title="Leave without publishing?"
        confirmLabel="Discard & leave"
        tone="danger"
        onClose={() => setPendingTo(null)}
        onConfirm={() => {
          guard.current.dirty = false;
          const target = pendingTo;
          setPendingTo(null);
          if (target) navigate(target);
        }}
      >
        <p>
          This page has edits that have not been saved. If you leave now, those changes will be
          lost.
        </p>
      </ConfirmDialog>
    </div>
  );
}
