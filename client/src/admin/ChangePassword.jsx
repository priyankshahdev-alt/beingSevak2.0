import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { api } from './api';
import { Alert } from './ui';

export default function ChangePassword() {
  const { user, onUserChange } = useOutletContext();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setDone(false);

    if (newPassword.length < 10) {
      setError('Use at least 10 characters for the new password.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('The two new passwords do not match.');
      return;
    }

    setBusy(true);
    try {
      const result = await api('/api/admin/password', {
        method: 'PUT',
        body: { currentPassword, newPassword },
      });
      onUserChange(result.user);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setDone(true);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <header className="adm-page-head">
        <div>
          <span className="studio-eyebrow">Account</span>
          <h1>Password</h1>
          <p>Signed in as {user.email}. Other devices are signed out after a change.</p>
        </div>
      </header>

      <div style={{ maxWidth: 480 }}>
        {user.mustChangePassword ? (
          <div style={{ marginBottom: 16 }}>
            <Alert tone="info" icon="fa-key">
              This account is still using the temporary password.
            </Alert>
          </div>
        ) : null}

        {done ? (
          <div style={{ marginBottom: 16 }}>
            <Alert tone="good" icon="fa-circle-check">
              Password updated.
            </Alert>
          </div>
        ) : null}

        {error ? (
          <div style={{ marginBottom: 16 }}>
            <Alert tone="error" icon="fa-triangle-exclamation">
              {error}
            </Alert>
          </div>
        ) : null}

        <form className="studio-form-card" onSubmit={handleSubmit}>
          <div className="adm-field">
            <label className="adm-label" htmlFor="adm-current">
              Current password
            </label>
            <input
              id="adm-current"
              className="adm-input"
              type="password"
              autoComplete="current-password"
              required
              value={currentPassword}
              onChange={(event) => setCurrentPassword(event.target.value)}
            />
          </div>

          <div className="adm-field">
            <label className="adm-label" htmlFor="adm-new">
              New password
            </label>
            <input
              id="adm-new"
              className="adm-input"
              type="password"
              autoComplete="new-password"
              required
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
            />
            <span className="adm-hint">At least 10 characters. A short sentence works well.</span>
          </div>

          <div className="adm-field">
            <label className="adm-label" htmlFor="adm-confirm">
              Confirm new password
            </label>
            <input
              id="adm-confirm"
              className="adm-input"
              type="password"
              autoComplete="new-password"
              required
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
            />
          </div>

          <button className="adm-btn" type="submit" disabled={busy} style={{ marginTop: 4 }}>
            {busy ? 'Updating…' : 'Update password'}
          </button>
        </form>
      </div>
    </>
  );
}
