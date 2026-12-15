import { useState } from 'react';
import { api } from './api';
import { Alert } from './ui';

export default function AdminLogin({ initialError, onSignedIn }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(initialError || '');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');

    try {
      const data = await api('/api/admin/login', {
        method: 'POST',
        body: { email, password },
      });
      onSignedIn(data.user);
    } catch (requestError) {
      setError(requestError.message);
      setBusy(false);
    }
  }

  return (
    <div className="adm">
      <main className="adm-auth">
        <span className="studio-auth-blob is-one" aria-hidden="true" />
        <span className="studio-auth-blob is-two" aria-hidden="true" />

        <div className="studio-auth-card">
          <div className="studio-auth-brand">
            <span className="studio-auth-logo">
              <img
                src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246326/Beingsevak/logo11.webp"
                alt=""
              />
            </span>
            <div>
              <div className="studio-auth-brand-name">Being Sevak</div>
              <div className="studio-auth-brand-role">Charitable Trust</div>
            </div>
          </div>

          <span className="studio-eyebrow">Admin access</span>
          <h1>Content Studio</h1>
          <p>Sign in to edit the website, preview changes and publish to the live site.</p>

          {error ? (
            <div className="studio-auth-error">
              <Alert tone="error" icon="fa-triangle-exclamation">
                {error}
              </Alert>
            </div>
          ) : null}

          <form className="studio-auth-form" onSubmit={handleSubmit}>
            <div className="adm-field">
              <label className="adm-label" htmlFor="adm-email">
                Email address
              </label>
              <input
                id="adm-email"
                className="adm-input"
                type="email"
                name="email"
                autoComplete="username"
                inputMode="email"
                autoCapitalize="none"
                spellCheck="false"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>

            <div className="adm-field">
              <div className="adm-field-row">
                <label className="adm-label" htmlFor="adm-password">
                  Password
                </label>
                <button
                  type="button"
                  className="adm-link-btn"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-pressed={showPassword}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              <input
                id="adm-password"
                className="adm-input"
                type={showPassword ? 'text' : 'password'}
                name="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>

            <button className="studio-auth-submit" type="submit" disabled={busy}>
              {busy ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <p className="studio-auth-help">
            Authorised staff only. If you are locked out, ask the site owner to reset your password.
          </p>
        </div>
      </main>
    </div>
  );
}
