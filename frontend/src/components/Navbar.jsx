export default function Navbar({ user, isAdmin, onLogout }) {
  const initials = user?.id
    ? String(user.id).slice(0, 2).toUpperCase()
    : '??';

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect width="24" height="24" rx="6" fill="var(--accent)" fillOpacity=".18"/>
            <path d="M6 8h12M6 12h9M6 16h6" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
          <span className="navbar-brand-text">Helpdesk</span>
        </div>

        <nav className="navbar-right" aria-label="Konto użytkownika">
          <div className="user-chip" aria-hidden="true">
            <span className="user-avatar">{initials}</span>
            <div className="user-info">
              <span className="user-name">ID {user?.id}</span>
              <span className={`user-role${isAdmin ? ' user-role--admin' : ''}`}>
                {isAdmin ? 'Administrator' : 'Użytkownik'}
              </span>
            </div>
          </div>

          <button
            className="btn btn--ghost btn--sm"
            onClick={onLogout}
            aria-label="Wyloguj się"
          >
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
              <path d="M10 5l3 3-3 3M13 8H6M6 2H3a1 1 0 00-1 1v9a1 1 0 001 1h3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Wyloguj
          </button>
        </nav>
      </div>

      <style>{`
        .navbar {
          position: sticky; top: 0; z-index: 100;
          background: rgba(15,17,23,0.85);
          border-bottom: 1px solid var(--border);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
        .navbar-inner {
          max-width: 1100px; margin: 0 auto;
          display: flex; align-items: center; justify-content: space-between;
          padding: 0.85rem 1.5rem;
        }
        .navbar-brand {
          display: flex; align-items: center; gap: 0.6rem;
        }
        .navbar-brand-text {
          font-weight: 700; font-size: 1rem;
          letter-spacing: -0.3px; color: var(--text-primary);
        }
        .navbar-right { display: flex; align-items: center; gap: 1rem; }

        .user-chip { display: flex; align-items: center; gap: 0.6rem; }
        .user-avatar {
          width: 32px; height: 32px; border-radius: 50%;
          background: var(--accent-dim); border: 1px solid rgba(99,102,241,0.3);
          display: flex; align-items: center; justify-content: center;
          font-size: 0.7rem; font-weight: 700; color: var(--accent);
          font-family: var(--font-mono);
        }
        .user-info { display: flex; flex-direction: column; gap: 1px; }
        .user-name { font-size: 0.8rem; font-weight: 500; color: var(--text-primary); line-height: 1; }
        .user-role {
          font-size: 0.7rem; color: var(--text-muted); line-height: 1;
          text-transform: capitalize;
        }
        .user-role--admin { color: var(--accent); }

        @media (max-width: 480px) {
          .user-chip .user-info { display: none; }
        }
      `}</style>
    </header>
  );
}
