import { useState, useEffect } from 'react';
import {
  fetchAdminPanel,
  fetchTicketStats
} from '../api/client';


export default function AdminPanel() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError('');
      try {
        await fetchAdminPanel();

        const stats = await fetchTicketStats();

        setData(stats);
      } catch (err) {
        setError(err.message || 'Błąd dostępu do panelu admina.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <section className="admin-panel animate-fade">
      <div className="admin-header">
        <div className="admin-icon" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M9 2a3 3 0 100 6 3 3 0 000-6zM3 15c0-3.314 2.686-5 6-5s6 1.686 6 5" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
        <div>
          <h2 className="admin-title">Panel administratora</h2>
          <p className="admin-subtitle">Dostęp ograniczony — rola: <code className="role-tag">admin</code></p>
        </div>
      </div>

      {loading ? (
        <div className="admin-state">
          <span className="spinner" aria-hidden="true" />
          Weryfikowanie uprawnień…
        </div>
      ) : error ? (
        <div className="alert alert--error" role="alert">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M8 5v4M8 11v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          {error}
        </div>
      ) : (
        <>
          <div className="admin-success">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="10" cy="10" r="9" stroke="var(--status-open)" strokeWidth="1.5"/>
              <path d="M6 10l3 3 5-6" stroke="var(--status-open)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>

            <span>Dostęp administratora potwierdzony.</span>
          </div>

          <div className="stats-grid-top">

            <div className="stat-card stat-card--hero">
              <span className="stat-label">Wszystkie</span>
              <span className="stat-value">{data.total}</span>
            </div>

            <div className="stat-card stat-card--hero">
              <span className="stat-label">Krytyczne</span>
              <span
                className="stat-value"
                style={{ color: 'var(--status-high)' }}
              >
                {data.critical}
              </span>
            </div>

          </div>

          <div className="stats-grid-bottom">

            <div className="stat-card">
              <span className="stat-label">Otwarte</span>
              <span
                className="stat-value"
                style={{ color: 'var(--status-open)' }}
              >
                {data.open}
              </span>
            </div>

            <div className="stat-card">
              <span className="stat-label">W toku</span>
              <span
                className="stat-value"
                style={{ color: 'var(--status-pending)' }}
              >
                {data.pending}
              </span>
            </div>

            <div className="stat-card">
              <span className="stat-label">Zamknięte</span>
              <span
                className="stat-value"
                style={{ color: 'var(--text-secondary)' }}
              >
                {data.closed}
              </span>
            </div>

          </div>
        </>
      )}

      <style>{`
        .admin-panel {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 1.75rem;
        }
        .admin-header {
          display: flex; align-items: flex-start; gap: 1rem;
          margin-bottom: 1.5rem;
        }
        .admin-icon {
          width: 40px; height: 40px; border-radius: var(--radius-md);
          background: var(--accent-dim); border: 1px solid rgba(99,102,241,0.3);
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .admin-title { font-size: 1rem; font-weight: 600; color: var(--text-primary); margin-bottom: 0.2rem; }
        .admin-subtitle { font-size: 0.85rem; color: var(--text-secondary); }
        .role-tag {
          font-family: var(--font-mono); font-size: 0.8rem;
          color: var(--accent); background: var(--accent-dim);
          padding: 1px 6px; border-radius: 4px;
        }
        .admin-state {
          display: flex; align-items: center; gap: 0.6rem;
          color: var(--text-secondary); font-size: 0.9rem;
          padding: 0.75rem 0;
        }
        .admin-success {
          display: flex; align-items: center; gap: 0.6rem;
          color: var(--status-open); font-size: 0.9rem; font-weight: 500;
          padding: 0.75rem 1rem;
          background: rgba(34,197,94,0.07); border: 1px solid rgba(34,197,94,0.2);
          border-radius: var(--radius-md);
          margin-bottom: 1.25rem;
        }
        .admin-info {
          display: flex; flex-direction: column; gap: 0;
          border: 1px solid var(--border); border-radius: var(--radius-md);
          overflow: hidden;
        }
        .stats-grid-top {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .stats-grid-bottom {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
        }
        .stat-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .stat-card--hero {
          min-height: 120px;
          justify-content: center;
        }
        .stat-label {
          color: var(--text-muted);
          font-size: 0.8rem;
        }
        .stat-value {
          color: var(--text-primary);
          font-size: 1.8rem;
          font-weight: 700;
        }
        .info-row {
          display: flex; align-items: center;
          padding: 0.65rem 1rem; gap: 1rem;
          border-bottom: 1px solid var(--border);
          font-size: 0.83rem;
        }
        .info-row:last-child { border-bottom: none; }
        .info-key { color: var(--text-muted); min-width: 140px; }
        .info-val {
          font-family: var(--font-mono); font-size: 0.78rem;
          color: var(--text-secondary);
        }
      `}</style>
    </section>
  );
}
