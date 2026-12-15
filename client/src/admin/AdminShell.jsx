import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { api } from './api';

const NAV = [
  {
    label: 'Content',
    items: [
      { to: '/admin', end: true, icon: 'fa-gauge-high', label: 'Overview' },
      { to: '/admin/home', icon: 'fa-house', label: 'Home' },
      { to: '/admin/pages', icon: 'fa-file-lines', label: 'Pages' },
    ],
  },
  {
    label: 'Account',
    items: [{ to: '/admin/account/password', icon: 'fa-key', label: 'Password' }],
  },
];

function titleFor(pathname) {
  if (pathname === '/admin' || pathname === '/admin/') return 'Overview';
  if (pathname === '/admin/home') return 'Home';
  if (pathname === '/admin/pages') return 'Pages';
  if (pathname.startsWith('/admin/pages/')) return 'Edit page';
  if (pathname.startsWith('/admin/account/password')) return 'Password';
  return 'Admin';
}

export default function AdminShell({ user, onUserChange, onSignedOut }) {
  const location = useLocation();
  const [navOpen, setNavOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    setNavOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = navOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [navOpen]);

  useEffect(() => {
    document.title = `${titleFor(location.pathname)} · Being Sevak admin`;
  }, [location.pathname]);

  async function signOut() {
    setSigningOut(true);
    try {
      await api('/api/admin/logout', { method: 'POST' });
    } catch {
      // The cookie is cleared by the server when it can be reached; sign out
      // locally either way.
    } finally {
      onSignedOut();
    }
  }

  const initials = (user.name || user.email || 'A')
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const sidebar = (
    <aside className={`adm-sidebar${navOpen ? ' is-open' : ''}`}>
      <div className="adm-sidebar-head">
        <Link to="/admin" className="adm-brand">
          <img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246326/Beingsevak/logo11.webp" alt="" />
          <div className="adm-brand-copy">
            <span className="adm-brand-name">Being Sevak</span>
            <span className="adm-brand-role">Content admin</span>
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
        {NAV.map((group) => (
          <div className="adm-nav-group" key={group.label}>
            <span className="adm-nav-label">{group.label}</span>
            {group.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `adm-nav-item${isActive ? ' is-active' : ''}`}
              >
                <i className={`fa-solid ${item.icon}`} aria-hidden="true" />
                {item.label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="adm-sidebar-foot">
        <div className="adm-account">
          <span className="adm-avatar" aria-hidden="true">
            {initials}
          </span>
          <div className="adm-account-copy">
            <span className="adm-account-email">{user.email}</span>
            <span className="adm-account-role">{user.role}</span>
          </div>
        </div>
        <div className="adm-sidebar-actions">
          <Link to="/admin/account/password" className="adm-btn adm-btn-quiet">
            Password
          </Link>
          <button
            type="button"
            className="adm-btn adm-btn-quiet"
            onClick={signOut}
            disabled={signingOut}
          >
            {signingOut ? 'Signing out…' : 'Sign out'}
          </button>
        </div>
      </div>
    </aside>
  );

  return (
    <div className="adm">
      <div className="adm-shell">
        <a className="adm-skip" href="#adm-content">
          Skip to content
        </a>

        {sidebar}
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
            <span className="adm-topbar-title">{titleFor(location.pathname)}</span>
            <span className="adm-topbar-spacer" />
            <a
              className="adm-topbar-link"
              href="/"
              target="_blank"
              rel="noreferrer"
              title="Open the live site"
            >
              <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
              <span>View site</span>
            </a>
          </header>

          {user.mustChangePassword ? (
            <div className="adm-banner" role="status">
              <span>You are using the temporary password. Change it to keep this admin secure.</span>
              <Link to="/admin/account/password">Change password</Link>
            </div>
          ) : null}

          <main className="adm-page" id="adm-content">
            <Outlet context={{ user, onUserChange }} />
          </main>
        </div>
      </div>
    </div>
  );
}
