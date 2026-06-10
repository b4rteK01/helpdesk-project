import { useState } from 'react';
import { createTicket } from '../api/client';

export default function TicketForm({ onCreated }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('LOW');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');

    const t = title.trim();
    const d = description.trim();

    if (!t || !d) {
      setError('Tytuł i opis są wymagane.');
      return;
    }
    if (typeof t !== 'string' || typeof d !== 'string') {
      setError('Nieprawidłowe dane.');
      return;
    }

    setLoading(true);
    try {
      const ticket = await createTicket(
        t,
        d,
        priority
      );
      setSuccess(`Zgłoszenie #${ticket.id} zostało utworzone.`);
      setTitle('');
      setDescription('');
      setTimeout(() => {
        setOpen(false);
        setSuccess('');
        onCreated?.();
      }, 1400);
    } catch (err) {
      setError(err.message || 'Nie udało się utworzyć zgłoszenia.');
    } finally {
      setLoading(false);
    }
  }

  function handleOpen() {
    setOpen(true);
    setError('');
    setSuccess('');
  }

  function handleCancel() {
    setOpen(false);
    setTitle('');
    setDescription('');
    setPriority('LOW');
    setError('');
    setSuccess('');
  }

  if (!open) {
    return (
      <button className="btn btn--primary" onClick={handleOpen}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        Nowe zgłoszenie
      </button>
    );
  }

  return (
    <div className="ticket-form-card animate-fade">
      <div className="ticket-form-header">
        <h2 className="ticket-form-title">Nowe zgłoszenie</h2>
        <button
          className="icon-btn"
          onClick={handleCancel}
          aria-label="Anuluj"
          disabled={loading}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="ticket-form" noValidate>
        <div className="field">
          <label htmlFor="ticket-title" className="field-label">
            Tytuł <span className="field-required" aria-hidden="true">*</span>
          </label>
          <input
            id="ticket-title"
            type="text"
            className="field-input"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Krótki opis problemu"
            disabled={loading}
            maxLength={200}
            autoFocus
          />
          <span className="field-hint">{title.length}/200</span>
        </div>

        <div className="field">
          <label
            htmlFor="ticket-priority"
            className="field-label"
          >
            Priorytet
          </label>

          <select
            id="ticket-priority"
            className="field-input"
            value={priority}
            onChange={e => setPriority(e.target.value)}
            disabled={loading}
          >
            <option value="LOW">Niski</option>
            <option value="MEDIUM">Średni</option>
            <option value="HIGH">Wysoki</option>
            <option value="CRITICAL">Krytyczny</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="ticket-desc" className="field-label">
            Opis <span className="field-required" aria-hidden="true">*</span>
          </label>
          <textarea
            id="ticket-desc"
            className="field-input field-textarea"
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Szczegółowy opis problemu…"
            disabled={loading}
            maxLength={2000}
            rows={5}
          />
          <span className="field-hint">{description.length}/2000</span>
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

        {success && (
          <div className="alert alert--success" role="status">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <cirhandlecancelcle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M5 8l2.5 2.5L11 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {success}
          </div>
        )}

        <div className="ticket-form-actions">
          <button
            type="button"
            className="btn btn--ghost"
            onClick={handleCancel}
            disabled={loading}
          >
            Anuluj
          </button>
          <button
            type="submit"
            className="btn btn--primary"
            disabled={loading || !!success}
          >
            {loading && <span className="spinner" aria-hidden="true" />}
            {loading ? 'Wysyłanie…' : 'Wyślij zgłoszenie'}
          </button>
        </div>
      </form>

      <style>{`
        .ticket-form-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 1.75rem;
          box-shadow: var(--shadow-md);
        }
        .ticket-form-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
        }
        .ticket-form-title {
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--text-primary);
        }
        .ticket-form {
          display: flex;
          flex-direction: column;
          gap: 1.1rem;
        }
        .ticket-form-actions {
          display: flex;
          gap: 0.75rem;
          justify-content: flex-end;
          padding-top: 0.25rem;
        }
      `}</style>
    </div>
  );
}
