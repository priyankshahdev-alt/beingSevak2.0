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
        <aside className="adm-auth-media" aria-hidden="true">
          <img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246192/Beingsevak/images/opt/annapurna_1.webp" alt="" />
          <div className="adm-auth-media-foot">
            <h2>Content from the field, kept current.</h2>
            <p>
              Photos, reports and mission pages for Being Sevak Charitable Trust, edited in one
              place.
            </p>
          </div>
        </aside>

        <div className="adm-auth-main">
          <div className="adm-auth-box">
            <div className="adm-brand">
              <img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246326/Beingsevak/logo11.webp" alt="" />
              <div className="adm-brand-copy">
                <span className="adm-brand-name">Being Sevak Charitable Trust</span>
                <span className="adm-brand-role">Content admin</span>
              </div>
            </div>

            <h1>Sign in</h1>
            <p>Use the staff account to edit the website.</p>

            {error ? (
              <div className="adm-auth-error">
                <Alert tone="error" icon="fa-triangle-exclamation">
                  {error}
                </Alert>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} noValidate={false}>
              <div className="adm-field">
                <label className="adm-label" htmlFor="adm-email">
                  Email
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

              <button className="adm-btn adm-btn-block" type="submit" disabled={busy}>
                {busy ? 'Signing in…' : 'Sign in'}
              </button>
            </form>

            <p className="adm-auth-help">
              Authorised staff only. If you are locked out, ask the site owner to reset your
              password.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
