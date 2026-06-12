import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './hooks/useAuth';
import { fetchTickets } from './api/client';
import LoginPage from './components/LoginPage';
import Navbar from './components/Navbar';
import TicketForm from './components/TicketForm';
import TicketList from './components/TicketList';
import AdminPanel from './components/AdminPanel';
import { ToastProvider } from './components/Toast';

/* ---- Dashboard ---- */
function Dashboard({ auth }) {
  const [tickets, setTickets] = useState([]);
  const [ticketsLoading, setTicketsLoading] = useState(true);
  const [ticketsError, setTicketsError] = useState('');
  const [activeTab, setActiveTab] = useState('tickets');

  const loadTickets = useCallback(async () => {
    setTicketsLoading(true);
    setTicketsError('');
    try {
      const data = await fetchTickets();
      setTickets(Array.isArray(data) ? data : []);
    } catch (err) {
      setTicketsError(err.message || 'Błąd pobierania zgłoszeń.');
    } finally {
      setTicketsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTickets();
  }, [loadTickets]);

  return (
    <>
      <Navbar
        user={auth.user}
        isAdmin={auth.isAdmin}
        onLogout={auth.logout}
        onDeleteAccount={auth.deleteAccount}
      />

      <main className="dashboard">
        {/* Sidebar */}
        <aside className="sidebar">
          <nav className="sidebar-nav" aria-label="Nawigacja główna">
            <button
              className={'nav-item' + (activeTab === 'tickets' ? ' nav-item--active' : '')}
              onClick={() => setActiveTab('tickets')}
              aria-current={activeTab === 'tickets' ? 'page' : undefined}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="12" height="12" rx="3" stroke="currentColor" strokeWidth="1.4"/>
                <path d="M5 6h6M5 9h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
              </svg>
              Zgłoszenia
              {tickets.length > 0 && (
                <span className="nav-badge">{tickets.length}</span>
              )}
            </button>

            {auth.isAdmin && (
              <button
                className={'nav-item' + (activeTab === 'admin' ? ' nav-item--active' : '')}
                onClick={() => setActiveTab('admin')}
                aria-current={activeTab === 'admin' ? 'page' : undefined}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M8 2a3 3 0 100 6 3 3 0 000-6zM2 14c0-3.314 2.686-5 6-5s6 1.686 6 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                </svg>
                Admin
                <span className="nav-badge nav-badge--accent">RBAC</span>
              </button>
            )}
          </nav>

          <div className="sidebar-footer">
            <div className="security-chips">
              <span className="sec-chip" title="JWT Authentication">JWT</span>
              <span className="sec-chip" title="Role-Based Access Control">RBAC</span>
              <span className="sec-chip" title="Parametrized SQL Queries">SQL ✓</span>
            </div>
          </div>
        </aside>

        {/* Content */}
        <div className="content animate-fade" key={activeTab}>
          {activeTab === 'tickets' && (
            <div className="content-inner">
              <TicketForm onCreated={loadTickets} />
              <TicketList
                tickets={tickets}
                loading={ticketsLoading}
                error={ticketsError}
                onRefresh={loadTickets}
                user={auth.user}
              />
            </div>
          )}

          {activeTab === 'admin' && auth.isAdmin && (
            <div className="content-inner">
              <AdminPanel />
            </div>
          )}
        </div>
      </main>

      <style>{`
        .dashboard {
          display: grid;
          grid-template-columns: 220px 1fr;
          min-height: calc(100vh - 57px);
        }

        .sidebar {
          border-right: 1px solid var(--border);
          padding: 1.25rem 0.75rem;
          display: flex; flex-direction: column; justify-content: space-between;
          background: var(--surface);
          position: sticky; top: 57px; height: calc(100vh - 57px); overflow-y: auto;
        }
        .sidebar-nav { display: flex; flex-direction: column; gap: 0.25rem; }

        .nav-item {
          display: flex; align-items: center; gap: 0.6rem;
          width: 100%; text-align: left;
          padding: 0.6rem 0.75rem;
          border-radius: var(--radius-md);
          font-size: 0.875rem; font-weight: 500;
          color: var(--text-secondary);
          background: transparent; border: none; cursor: pointer;
          transition: color 0.15s cubic-bezier(0.4,0,0.2,1), background 0.15s cubic-bezier(0.4,0,0.2,1);
        }
        .nav-item:hover { color: var(--text-primary); background: var(--surface-2); }
        .nav-item--active { color: var(--text-primary); background: var(--surface-3); }
        .nav-badge {
          margin-left: auto;
          font-family: var(--font-mono); font-size: 0.7rem;
          background: var(--surface-3); color: var(--text-secondary);
          padding: 2px 6px; border-radius: 99px;
        }
        .nav-badge--accent { color: var(--accent); background: var(--accent-dim); }

        .sidebar-footer { padding-top: 1rem; border-top: 1px solid var(--border); }
        .security-chips { display: flex; flex-wrap: wrap; gap: 0.35rem; }
        .sec-chip {
          font-family: var(--font-mono); font-size: 0.65rem; font-weight: 600;
          letter-spacing: 0.3px; text-transform: uppercase;
          padding: 2px 7px; border-radius: 4px;
          background: var(--surface-3); color: var(--text-muted);
          border: 1px solid var(--border);
          cursor: help;
        }

        .content { padding: 1.75rem; min-width: 0; }
        .content-inner {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;

          width: 100%;
        }
        @media (max-width: 768px) {
          .dashboard { grid-template-columns: 1fr; }
          .sidebar {
            position: static; height: auto;
            border-right: none; border-bottom: 1px solid var(--border);
            padding: 0.75rem;
          }
          .sidebar-nav { flex-direction: row; }
          .sidebar-footer { display: none; }
          .content { padding: 1.25rem; }
        }
      `}</style>
    </>
  );
}

/* ---- App root ---- */
export default function App() {
  const auth = useAuth();

  if (!auth.isAuthenticated) {
    return <LoginPage onLogin={auth.login} />;
  }

  return (
    <ToastProvider>
      <Dashboard auth={auth} />
    </ToastProvider>
  );
}
