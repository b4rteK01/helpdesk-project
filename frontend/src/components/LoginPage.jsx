import { useState } from 'react';
import { login as apiLogin } from '../api/client';

export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password) {
      setError('Podaj login i hasło.');
      return;
    }

    setLoading(true);
    try {
      const data = await apiLogin(username.trim(), password);
      onLogin(data.token);
    } catch (err) {
      setError(err.message || 'Błąd logowania.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-shell">
      {/* Ambient background grid */}
      <div className="login-grid" aria-hidden="true" />

      <div className="login-card animate-fade">
        <div className="login-brand">
          <span className="login-brand-icon" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="8" fill="var(--accent)" fillOpacity=".18"/>
              <path d="M7 10h14M7 14h10M7 18h7" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </span>
          <span className="login-brand-name">Helpdesk</span>
        </div>

        <h1 className="login-title">Logowanie</h1>
        <p className="login-subtitle">Wprowadź dane dostępowe, aby kontynuować.</p>

        <form onSubmit={handleSubmit} className="login-form" noValidate>
          <div className="field">
            <label htmlFor="username" className="field-label">Login</label>
            <input
              id="username"
              type="text"
              className="field-input"
              value={username}
              onChange={e => setUsername(e.target.value)}
              autoComplete="username"
              autoFocus
              placeholder="np. jan.kowalski"
              disabled={loading}
              maxLength={64}
            />
          </div>

          <div className="field">
            <label htmlFor="password" className="field-label">Hasło</label>
            <input
              id="password"
              type="password"
              className="field-input"
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoComplete="current-password"
              placeholder="••••••••"
              disabled={loading}
              maxLength={128}
            />
          </div>

          {error && (
            <div className="alert alert--error" role="alert">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M8 5v4M8 11v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              {error}
            </div>
          )}

          <button type="submit" className="btn btn--primary btn--full" disabled={loading}>
            {loading ? (
              <span className="spinner" aria-hidden="true" />
            ) : null}
            {loading ? 'Logowanie…' : 'Zaloguj się'}
          </button>
        </form>
      </div>

      <style>{`
        .login-shell {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          position: relative;
          overflow: hidden;
        }

        .login-grid {
          position: fixed;
          inset: 0;
          background-image:
            linear-gradient(var(--border) 1px, transparent 1px),
            linear-gradient(90deg, var(--border) 1px, transparent 1px);
          background-size: 48px 48px;
          opacity: 0.35;
          mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%);
          pointer-events: none;
        }

        .login-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 2.5rem;
          width: 100%;
          max-width: 400px;
          box-shadow: var(--shadow-lg);
          position: relative;
          z-index: 1;
        }

        .login-brand {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          margin-bottom: 2rem;
        }
        .login-brand-name {
          font-weight: 700;
          font-size: 1.05rem;
          letter-spacing: -0.3px;
          color: var(--text-primary);
        }

        .login-title {
          font-size: 1.55rem;
          font-weight: 700;
          letter-spacing: -0.5px;
          color: var(--text-primary);
          margin-bottom: 0.35rem;
        }
        .login-subtitle {
          color: var(--text-secondary);
          font-size: 0.9rem;
          margin-bottom: 2rem;
        }

        .login-form { display: flex; flex-direction: column; gap: 1.1rem; }
      `}</style>
    </div>
  );
}
