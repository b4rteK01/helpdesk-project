export default function ConfirmModal({
  open,
  title,
  message,
  confirmText = 'Potwierdź',
  cancelText = 'Anuluj',
  danger = false,
  onConfirm,
  onCancel
}) {
  if (!open) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal-card">

        <h3>{title}</h3>

        <p>{message}</p>

        <div className="modal-actions">
          <button
            className={
              danger
                ? 'btn btn--ghost'
                : 'btn btn--primary'
            }
            style={
              danger
                ? { color: '#ef4444' }
                : {}
            }
            onClick={onConfirm}
          >
            {confirmText}
          </button>

          <button
            className="btn btn--ghost"
            onClick={onCancel}
          >
            {cancelText}
          </button>
        </div>

      </div>
    </div>
  );
}