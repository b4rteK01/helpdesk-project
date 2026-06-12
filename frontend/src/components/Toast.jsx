import { createContext, useContext, useState } from 'react';

const ToastContext = createContext();

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  function showToast(message, type = 'success') {
    setToast({ message, type });

    setTimeout(() => {
      setToast(null);
    }, 3000);
  }

  return (
    <ToastContext.Provider value={showToast}>
      {children}

      {toast && (
        <div className={`toast toast--${toast.type}`}>
          {toast.message}
        </div>
      )}

      <style>{`
        .toast {
          position: fixed;
          bottom: 24px;
          right: 24px;

          z-index: 999999;

          padding: 0.9rem 1.1rem;

          border-radius: 12px;

          background: var(--surface);

          border: 1px solid var(--border);

          color: var(--text-primary);

          box-shadow: 0 10px 30px rgba(0,0,0,.25);

          animation: toast-in .2s ease;
        }

        .toast--success {
          border-color: var(--status-open);
        }

        .toast--error {
          border-color: #ef4444;
        }

        @keyframes toast-in {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}