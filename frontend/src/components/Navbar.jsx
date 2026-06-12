import { useState } from 'react';
import {
  changePassword,
  deleteMyAccount
} from '../api/client';
import { useToast } from './Toast';
import ConfirmModal from './ConfirmModal';

export default function Navbar({ user, isAdmin, onLogout, onDeleteAccount }) {
  const displayName = user?.username || (user?.id ? `ID ${user.id}` : '??');
  const initials = user?.username
    ? String(user.username).slice(0, 2).toUpperCase()
    : (user?.id ? String(user.id).slice(0, 2).toUpperCase() : '??');
    const showToast = useToast();

  const [menuOpen, setMenuOpen] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [deletePassword, setDeletePassword] = useState('');
  const [confirmDeletePassword, setConfirmDeletePassword] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] =
  useState(false);

async function handleDeleteAccount() {
  if (deletePassword !== confirmDeletePassword) {
    showToast('Hasła nie są zgodne.', 'error');
    return;
  }

  try {
    await deleteMyAccount(deletePassword);

    showToast('Konto zostało usunięte.', 'error');

    setDeletePassword('');
    setConfirmDeletePassword('');
    setShowDeleteModal(false);

    onLogout();
  } catch (err) {
    showToast(err.message), 'error';
  }
}

async function handlePasswordChange() {

  if (newPassword !== confirmPassword) {
    showToast('Nowe hasła nie są zgodne.', 'error');
    return;
  }

  if (currentPassword === newPassword) {
    showToast(
      'Nowe hasło musi różnić się od aktualnego.', 
      'error'
    );
    return;
  }

  if (newPassword.length < 6) {
    showToast(
      'Nowe hasło musi mieć co najmniej 6 znaków.', 
      'error'
    );
    return;
  }

  try {

    await changePassword(
      currentPassword,
      newPassword
    );

    showToast('Hasło zostało zmienione.', 'success');

    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');

    setShowPasswordModal(false);

  } catch (err) {

    showToast(err.message, 'error');

  }
}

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
          <div
            className="user-chip"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ cursor: 'pointer' }}
          >
            <span className="user-avatar">{initials}</span>
            <div className="user-info">
              <span className="user-name">{displayName}</span>
              <span className={`user-role${isAdmin ? ' user-role--admin' : ''}`}>
                {isAdmin ? 'Administrator' : 'Użytkownik'}
              </span>
            </div>
          </div>
          {menuOpen && (
            <div className="user-menu">

              <div className="user-menu-header">
                <strong>{displayName}</strong>
                <span>
                  {isAdmin ? 'Administrator' : 'Użytkownik'}
                </span>
              </div>

              <button
                className="user-menu-item"
                onClick={() => {
                  setMenuOpen(false);
                  setShowPasswordModal(true);
                }}
              >
                Zmień hasło
              </button>

              {!isAdmin && (
                <button
                  className="user-menu-item danger"
                  onClick={() => {
                    setMenuOpen(false);
                    setShowDeleteModal(true);
                  }}
                >
                  Usuń konto
                </button>
              )}

              <button
                className="user-menu-item"
                onClick={onLogout}
              >
                Wyloguj
              </button>

            </div>
          )}
        </nav>
      </div>
      {showDeleteModal && (
        <div className="modal-backdrop">

          <div className="modal-card">

            <h3>Usuń konto</h3>

            <p>
              Ta operacja jest nieodwracalna.
            </p>

            <input
              type="password"
              placeholder="Podaj hasło"
              value={deletePassword}
              onChange={(e) =>
                setDeletePassword(e.target.value)
              }
            />
            <input
              type="password"
              placeholder="Potwierdź hasło"
              value={confirmDeletePassword}
              onChange={(e) =>
                setConfirmDeletePassword(e.target.value)
              }
            />

            <div className="modal-actions">

              <button
                className="btn btn--ghost"
                style={{ color: '#ef4444' }}
                onClick={() => setShowDeleteConfirm(true)}
              >
                Usuń konto
              </button>

              <button
                className="btn btn--ghost"
                onClick={() =>
                  setShowDeleteModal(false)
                }
              >
                Anuluj
              </button>

            </div>

          </div>

        </div>
      )}

      {showPasswordModal && (
        <div className="modal-backdrop">

          <div className="modal-card">

            <h3>Zmiana hasła</h3>

            <input
              type="password"
              placeholder="Aktualne hasło"
              value={currentPassword}
              onChange={(e) =>
                setCurrentPassword(e.target.value)
              }
            />

            <input
              type="password"
              placeholder="Nowe hasło"
              value={newPassword}
              onChange={(e) =>
                setNewPassword(e.target.value)
              }
            />

            <input
              type="password"
              placeholder="Powtórz nowe hasło"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
            />

            <div className="modal-actions">

              <button
                className="btn btn--primary"
                onClick={handlePasswordChange}
              >
                Zmień hasło
              </button>

              <button
                className="btn btn--ghost"
                onClick={() =>
                  setShowPasswordModal(false)
                }
              >
                Anuluj
              </button>

            </div>

          </div>

        </div>
      )}

      <ConfirmModal
        open={showDeleteConfirm}
        title="Usuń konto"
        message="Czy na pewno chcesz usunąć konto? Ta operacja jest nieodwracalna."
        confirmText="Usuń konto"
        danger={true}
        onCancel={() =>
          setShowDeleteConfirm(false)
        }
        onConfirm={() => {
          setShowDeleteConfirm(false);
          handleDeleteAccount();
        }}
      />

      <style>{`
        .navbar {
          position: sticky; top: 0; z-index: 100;
          background: rgba(15,17,23,0.85);
          border-bottom: 1px solid var(--border);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
        .navbar-inner {
          width: 100%;

          display: flex;
          align-items: center;
          justify-content: space-between;

          padding: 0.85rem 1.5rem;
        }
        .navbar-brand {
          display: flex; align-items: center; gap: 0.6rem;
        }
        .navbar-brand-text {
          font-weight: 700; font-size: 1rem;
          letter-spacing: -0.3px; color: var(--text-primary);
        }
        .navbar-right { display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; justify-content: flex-end; position: relative;}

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

        .user-menu {
          position: absolute;
          top: 60px;
          right: 0;
          min-width: 220px;

          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;

          overflow: hidden;
          z-index: 999;
        }

        .user-menu-header {
          display: flex;
          flex-direction: column;

          gap: 0.25rem;

          padding: 1rem;

          border-bottom: 1px solid var(--border);
        }

        .user-menu-item {
          width: 100%;

          border: none;
          background: transparent;

          color: var(--text-primary);

          text-align: left;

          padding: 0.9rem 1rem;

          cursor: pointer;
        }

        .user-menu-item:hover {
          background: rgba(255,255,255,0.04);
        }

        .user-menu-item.danger {
          color: #ef4444;
        }

        .modal-backdrop {
          position: fixed;

          top: 0;
          left: 0;

          width: 100vw;
          height: 100vh;

          background: rgba(0,0,0,0.55);

          display: grid;
          place-items: center;

          z-index: 99999;
        }

        .modal-card {
          width: 100%;
          max-width: 420px;

          max-height: 90vh;
          overflow-y: auto;

          background: var(--surface);

          border: 1px solid var(--border);
          border-radius: 16px;

          padding: 1.5rem;

          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .modal-card input {
          background: var(--bg-secondary);
          color: var(--text-primary);

          border: 1px solid var(--border);
          border-radius: 10px;

          padding: 0.8rem;
        }

        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 0.75rem;
        }
      `}</style>
    </header>
  );
}
