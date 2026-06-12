import { useState } from 'react';
import {
  updateTicketStatus,
  deleteTicket,
  updateTicket
} from '../api/client';
import { useToast } from './Toast';
import ConfirmModal from './ConfirmModal';

const PRIORITY_MAP = {
  LOW: {
    label: 'Niski',
    color: 'var(--status-low)'
  },
  MEDIUM: {
    label: 'Średni',
    color: 'var(--status-medium)'
  },
  HIGH: {
    label: 'Wysoki',
    color: 'var(--status-high)'
  },
  CRITICAL: {
    label: 'Krytyczny',
    color: 'var(--status-high)'
  }
};

function formatDate(iso) {
  if (!iso) return '—';
  return new Intl.DateTimeFormat('pl-PL', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  }).format(new Date(iso));
}

function StatusDot({ status }) {
  const isOpen = status === 'OPEN' || !status;

  return (
    <span
      className={`status-dot${isOpen ? ' status-dot--pulse' : ''}`}
      style={{
        background: isOpen
          ? 'var(--status-open)'
          : status === 'PENDING'
            ? 'var(--status-pending)'
            : 'var(--status-closed)',
      }}
      aria-hidden="true"
    />
  );
}

function TicketRow({ ticket, onClick, selected }) {
  const priority =
  PRIORITY_MAP[ticket.priority] ||
  PRIORITY_MAP.LOW;

  return (
    <article
      className={`ticket-row${selected ? ' ticket-row--selected' : ''}`}
      onClick={() => onClick(ticket)}
      role="button"
      tabIndex={0}
      onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && onClick(ticket)}
      aria-expanded={selected}
    >
      <div className="ticket-row-left">
        <div className="ticket-row-top">
          <span className="ticket-id">#{String(ticket.id).padStart(4, '0')}</span>
          <StatusDot status={ticket.status} />
          <span className="ticket-status-label">
            {ticket.status === 'PENDING' ? 'W toku' :
            ticket.status === 'CLOSED'  ? 'Zamknięte' : 'Otwarte'}
          </span>
        </div>
        <h3 className="ticket-title">{ticket.title}</h3>
      </div>

      <div className="ticket-row-meta">
        {ticket.priority && (
          <span
            className="priority-badge"
            style={{ color: priority.color, borderColor: `${priority.color}40` }}
          >
            {priority.label}
          </span>
        )}
        <time className="ticket-date" dateTime={ticket.created_at}>
          {formatDate(ticket.created_at)}
        </time>
        <svg
          className={`ticket-chevron${selected ? ' ticket-chevron--open' : ''}`}
          width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"
        >
          <path d="M5 7l3 3 3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </article>
  );
}

function TicketDetail({ ticket, user, onClose }) {
  const priority =
  PRIORITY_MAP[ticket.priority] ||
  PRIORITY_MAP.LOW;

  const showToast = useToast();
  const [showDeleteConfirm, setShowDeleteConfirm] =
  useState(false);

  const canManageTicket =
  user?.role === 'admin' ||
  String(user?.id) === String(ticket.user_id);

  const [editing, setEditing] = useState(false);

  const [editTitle, setEditTitle] =
    useState(ticket.title);

  const [editDescription, setEditDescription] =
    useState(ticket.description);

  const [editPriority, setEditPriority] =
    useState(ticket.priority);

  const handleStatusChange = async (e) => {
      try {
        await updateTicketStatus(
          ticket.id,
          e.target.value
        );

        window.location.reload();
      } catch (err) {
        showToast(err.message, 'error');
      }
  };

  const handleDelete = async () => {
    try {
      await deleteTicket(ticket.id);
      
      showToast(
        'Zgłoszenie zostało usunięte.',
        'success'
      );

      window.location.reload();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleEditSave = async () => {
  try {
    await updateTicket(
      ticket.id,
      editTitle,
      editDescription,
      editPriority
    );

    showToast(
      'Zgłoszenie zostało zaktualizowane.',
      'success'
    );

    setEditing(false);

    window.location.reload();
  } catch (err) {
    showToast(err.message, 'error');
  }
};

  return (
    <div className="ticket-detail animate-fade">
      <div className="ticket-detail-header">
        <div>
          <span className="ticket-id ticket-id--lg">#{String(ticket.id).padStart(4, '0')}</span>
          <h2 className="ticket-detail-title">{ticket.title}</h2>
        </div>
        <button className="icon-btn" onClick={onClose} aria-label="Zamknij szczegóły">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      <div className="ticket-detail-meta">
        <div className="meta-chip">
          <StatusDot status={ticket.status} />

          {user?.role === 'admin' ? (
            <select
              className="field-input"
              value={ticket.status}
              onChange={handleStatusChange}
            >
              <option value="OPEN">Otwarte</option>
              <option value="PENDING">W toku</option>
              <option value="CLOSED">Zamknięte</option>
            </select>
          ) : (
            <span>
              {ticket.status === 'OPEN'
                ? 'Otwarte'
                : ticket.status === 'PENDING'
                ? 'W toku'
                : 'Zamknięte'}
            </span>
          )}
        </div>
        {ticket.priority && (
          <div
            className="meta-chip"
            style={{ color: priority.color, borderColor: `${priority.color}40` }}
          >
            {priority.label} priorytet
          </div>
        )}
        <div className="meta-chip">
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
            <rect x="1" y="2" width="11" height="10" rx="2" stroke="currentColor" strokeWidth="1.3"/>
            <path d="M4 1v2M9 1v2M1 5h11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
          {formatDate(ticket.created_at)}
        </div>
      </div>

      {ticket.username && (
        <div className="meta-chip">
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
            <circle cx="6.5" cy="4" r="2.3" stroke="currentColor" strokeWidth="1.3"/>
            <path
              d="M2.5 11c0-2 1.8-3.5 4-3.5s4 1.5 4 3.5"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </svg>

          Autor: {ticket.username}
        </div>
      )}

      <div className="ticket-detail-body">
        {editing ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem'
            }}
          >
            <input
              className="field-input"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              placeholder="Tytuł"
            />

            <textarea
              className="field-input field-textarea"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              rows={5}
            />

            <select
              className="field-input"
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value)}
            >
              <option value="LOW">Niski</option>
              <option value="MEDIUM">Średni</option>
              <option value="HIGH">Wysoki</option>
              <option value="CRITICAL">Krytyczny</option>
            </select>

            <div
              style={{
                display: 'flex',
                gap: '0.75rem'
              }}
            >
              <button
                className="btn btn--primary"
                onClick={handleEditSave}
              >
                Zapisz
              </button>

              <button
                className="btn btn--ghost"
                onClick={() => setEditing(false)}
              >
                Anuluj
              </button>
            </div>
          </div>
        ) : (
          <p className="ticket-desc">
            {ticket.description || '(brak opisu)'}
          </p>
        )}

        {!editing && canManageTicket && (
          <div
            style={{
              marginTop: '1rem',
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '0.75rem'
            }}
          >
            <button
              className="btn btn--primary"
              onClick={() => setEditing(true)}
            >
              Edytuj
            </button>

            <button
              className="btn btn--ghost"
              onClick={() =>
                setShowDeleteConfirm(true)
              }
            >
              Usuń zgłoszenie
            </button>
          </div>
        )}
      </div>
        <ConfirmModal
          open={showDeleteConfirm}
          title="Usuń zgłoszenie"
          message="Czy na pewno chcesz usunąć zgłoszenie?"
          confirmText="Usuń"
          danger={true}
          onCancel={() =>
            setShowDeleteConfirm(false)
          }
          onConfirm={() => {
            setShowDeleteConfirm(false);
            handleDelete();
          }}
        />
    </div>
  );
}

export default function TicketList({ tickets, loading, error, onRefresh, user }) {
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');

  const filtered = tickets.filter(t => {
    const q = search.toLowerCase();
    return (
      t.title?.toLowerCase().includes(q) ||
      t.description?.toLowerCase().includes(q) ||
      String(t.id).includes(q)
    );
  });

  function toggleTicket(ticket) {
    setSelected(prev => prev?.id === ticket.id ? null : ticket);
  }

  return (
    <section className="ticket-section">
      <div className="ticket-section-header">
        <div className="ticket-section-title-row">
          <h2 className="section-heading">Moje zgłoszenia</h2>
          <span className="count-badge">{tickets.length}</span>
        </div>

        <div className="ticket-controls">
          <div className="search-wrap">
            <svg className="search-icon" width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
              <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.4"/>
              <path d="M10.5 10.5l3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
            </svg>
            <input
              type="search"
              className="field-input search-input"
              placeholder="Szukaj zgłoszeń…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              aria-label="Szukaj zgłoszeń"
            />
          </div>
          <button
            className="btn btn--ghost btn--icon"
            onClick={onRefresh}
            aria-label="Odśwież listę"
            disabled={loading}
          >
            <svg
              width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true"
              style={loading ? { animation: 'spin 1s linear infinite' } : {}}
            >
              <path d="M13 7.5A5.5 5.5 0 112.5 4M2 2v3h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Detail panel */}
      {selected && (
        <TicketDetail
          ticket={selected}
          user={user}
          onClose={() => setSelected(null)}
        />
      )}

      {/* List */}
      {loading && !tickets.length ? (
        <div className="state-empty">
          <span className="spinner spinner--lg" aria-hidden="true" />
          <span>Ładowanie zgłoszeń…</span>
        </div>
      ) : error ? (
        <div className="alert alert--error" role="alert">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M8 5v4M8 11v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          {error}
        </div>
      ) : filtered.length === 0 ? (
        <div className="state-empty">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect x="6" y="8" width="28" height="24" rx="4" stroke="var(--text-muted)" strokeWidth="1.5"/>
            <path d="M12 16h16M12 22h10" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <p>{search ? 'Brak wyników dla tego zapytania.' : 'Brak zgłoszeń. Utwórz pierwsze.'}</p>
        </div>
      ) : (
        <div className="ticket-list">
          {filtered.map(t => (
            <TicketRow
              key={t.id}
              ticket={t}
              onClick={toggleTicket}
              selected={selected?.id === t.id}
            />
          ))}
        </div>
      )}

      <style>{`
        .ticket-section { display: flex; flex-direction: column; gap: 1rem; }
        .ticket-section-header {
          display: flex; align-items: flex-start;
          justify-content: space-between; flex-wrap: wrap; gap: 0.75rem;
        }
        .ticket-section-title-row { display: flex; align-items: center; gap: 0.6rem; }
        .section-heading {
          font-size: 1.05rem; font-weight: 600; color: var(--text-primary);
        }
        .count-badge {
          background: var(--accent-dim); color: var(--accent);
          font-size: 0.75rem; font-weight: 600;
          padding: 2px 8px; border-radius: 99px;
          font-family: var(--font-mono);
        }
        .ticket-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; }
        .search-wrap { position: relative;  flex: 1;}
        .search-icon {
          position: absolute; left: 10px; top: 50%; transform: translateY(-50%);
          color: var(--text-muted); pointer-events: none;
        }
        .search-input { padding-left: 2rem !important; min-width: 200px; width: 100%;}

        .ticket-list { display: flex; flex-direction: column; gap: 0.5rem; }

        .ticket-row {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          padding: 1rem 1.2rem;
          display: flex; align-items: center; justify-content: space-between; gap: 1rem;
          cursor: pointer;
          transition: border-color 0.15s var(--ease), background 0.15s var(--ease);
        }
        .ticket-row:hover { border-color: var(--border-light); background: var(--surface-2); }
        .ticket-row--selected {
          border-color: var(--accent);
          background: var(--surface-2);
        }
        .ticket-row-left { display: flex; flex-direction: column; gap: 0.3rem; min-width: 0; }
        .ticket-row-top { display: flex; align-items: center; gap: 0.5rem; }
        .ticket-id {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--text-muted);
          letter-spacing: 0.5px;
        }
        .ticket-id--lg { font-size: 0.85rem; margin-bottom: 0.25rem; display: block; }
        .status-dot {
          width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0;
        }
        .status-dot--pulse { animation: pulse-dot 2s ease-in-out infinite; }
        .ticket-status-label { font-size: 0.75rem; color: var(--text-secondary); }
        .ticket-title {
          font-size: 0.92rem;
          font-weight: 500;
          color: var(--text-primary);

          overflow: hidden;
          text-overflow: ellipsis;

          width: 100%;
        }

        .ticket-row-meta { display: flex; align-items: center; gap: 0.75rem; flex-shrink: 0; }
        .priority-badge {
          font-size: 0.72rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;
          border: 1px solid; border-radius: 99px;
          padding: 2px 8px;
        }
        .ticket-date { font-size: 0.78rem; color: var(--text-muted); white-space: nowrap; }
        .ticket-chevron { color: var(--text-muted); transition: transform 0.2s var(--ease); }
        .ticket-chevron--open { transform: rotate(180deg); }

        /* Detail */
        .ticket-detail {
          background: var(--surface-2);
          border: 1px solid var(--accent);
          border-radius: var(--radius-lg);
          padding: 1.5rem;
        }
        .ticket-detail-header {
          display: flex; align-items: flex-start; justify-content: space-between;
          margin-bottom: 1rem;
        }
        .ticket-detail-title {
          font-size: 1.05rem; font-weight: 600; color: var(--text-primary);
          line-height: 1.4;
        }
        .ticket-detail-meta { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem; }
        .meta-chip {
          display: inline-flex; align-items: center; gap: 0.35rem;
          font-size: 0.78rem; color: var(--text-secondary);
          background: var(--surface-3); border: 1px solid var(--border);
          border-radius: 99px; padding: 3px 10px;
        }
        .ticket-detail-body { padding-top: 0.5rem; border-top: 1px solid var(--border); }
        .ticket-desc {
          font-size: 0.9rem; color: var(--text-secondary); line-height: 1.7;
          white-space: pre-wrap; word-break: break-word;
        }

        /* States */
        .state-empty {
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          gap: 0.75rem; padding: 3rem 1rem;
          color: var(--text-muted); font-size: 0.9rem; text-align: center;
        }

        /* Responsive */
        @media (max-width: 640px) {
          .ticket-row { flex-direction: column; align-items: flex-start; }
          .ticket-row-meta { width: 100%; justify-content: space-between; }
          .ticket-chevron { display: none; }
          .ticket-title { max-width: 100%; white-space: normal; }
          .search-input { min-width: 140px; }
        }
      `}</style>
    </section>
  );
}
