import { useEffect, useState } from 'react';
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { RealtimeProvider } from '@neon/realtime-react';
import { api } from './api';
import { realtimeClient } from './realtime';
import './admin.css';
import './studio.css';
import AdminLogin from './AdminLogin';
import AdminShell from './AdminShell';
import Overview from './Overview';
import Activity from './Activity';
import PagesList from './PagesList';
import PageEditor from './PageEditor';
import ChangePassword from './ChangePassword';
import { Alert, EmptyState, SkeletonRows } from './ui';
import { ToastProvider } from './Toast';

function Splash() {
  return (
    <div className="adm">
      <div className="adm-splash">
        <div className="adm-brand">
          <img src="https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246326/Beingsevak/logo11.webp" alt="" />
          <div className="adm-brand-copy">
            <span className="adm-brand-name">Being Sevak</span>
            <span className="adm-brand-role">Content admin</span>
          </div>
        </div>
        <span className="adm-mono">Loading admin</span>
      </div>
    </div>
  );
}

function PageRedirect({ search, slug, icon, missingTitle, missingCopy }) {
  const [state, setState] = useState({ loading: true, id: '', error: '' });

  useEffect(() => {
    let alive = true;
    api(`/api/admin/pages?${search}`)
      .then((data) => {
        const page = (data.pages || []).find((item) => item.slug === slug);
        if (alive) setState({ loading: false, id: page?.id || '', error: '' });
      })
      .catch((error) => {
        if (alive) setState({ loading: false, id: '', error: error.message });
      });
    return () => {
      alive = false;
    };
  }, [search, slug]);

  if (state.loading) {
    return (
      <div className="adm-card">
        <SkeletonRows rows={4} />
      </div>
    );
  }

  if (state.error) {
    return (
      <Alert tone="error" icon="fa-triangle-exclamation">
        {state.error}
      </Alert>
    );
  }

  if (!state.id) {
    return (
      <div className="adm-card">
        <EmptyState icon={icon} title={missingTitle}>
          {missingCopy}
        </EmptyState>
      </div>
    );
  }

  return <Navigate to={`/admin/pages/${state.id}`} replace />;
}

function HomeRedirect() {
  return (
    <PageRedirect
      search="kind=home"
      slug="home"
      icon="fa-house"
      missingTitle="Home is not imported yet"
      missingCopy={
        <>
          Run <span className="adm-mono">npm run db:import</span> once to load the current site
          content.
        </>
      }
    />
  );
}

function NotFound() {  return (
    <>
      <header className="adm-page-head">
        <div>
          <h1>Not found</h1>
          <p>That admin screen does not exist.</p>
        </div>
      </header>
      <div className="adm-card">
        <EmptyState icon="fa-compass" title="Nothing here">
          <Link to="/admin">Back to overview</Link>
        </EmptyState>
      </div>
    </>
  );
}

export default function AdminApp() {
  const [auth, setAuth] = useState({ status: 'loading', user: null, error: '' });

  useEffect(() => {
    let alive = true;

    document.documentElement.classList.add('adm-scroll');
    document.title = 'Admin · Being Sevak';

    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);

    async function loadSession(attempt = 0) {
      try {
        return await api('/api/admin/me');
      } catch (error) {
        // In dev, Vite can be ready a moment before the API server. Retry a
        // couple of times before showing an error; 401 means signed out.
        if (error.status === 401 || attempt >= 2) throw error;
        await new Promise((resolve) => setTimeout(resolve, 1200));
        return loadSession(attempt + 1);
      }
    }

    loadSession()
      .then((data) => {
        if (alive) setAuth({ status: 'ready', user: data.user, error: '' });
      })
      .catch((error) => {
        if (!alive) return;
        setAuth({
          status: 'ready',
          user: null,
          error: error.status === 401 ? '' : error.message,
        });
      });

    return () => {
      alive = false;
      document.documentElement.classList.remove('adm-scroll');
      meta.remove();
    };
  }, []);

  if (auth.status === 'loading') return <Splash />;

  if (!auth.user) {
    return (
      <AdminLogin
        initialError={auth.error}
        onSignedIn={(user) => setAuth({ status: 'ready', user, error: '' })}
      />
    );
  }

  const routes = (
    <Routes>
      <Route
        element={
          <AdminShell
            user={auth.user}
            onUserChange={(user) => setAuth({ status: 'ready', user, error: '' })}
            onSignedOut={() => setAuth({ status: 'ready', user: null, error: '' })}
          />
        }
      >
        <Route index element={<Overview />} />
        <Route path="activity" element={<Activity />} />
        <Route path="home" element={<HomeRedirect />} />
        <Route path="pages" element={<PagesList />} />
        <Route path="pages/:id" element={<PageEditor />} />
        <Route path="account/password" element={<ChangePassword />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );

  const app = <ToastProvider>{routes}</ToastProvider>;

  if (!realtimeClient) return app;

  return <RealtimeProvider client={realtimeClient}>{app}</RealtimeProvider>;
}
