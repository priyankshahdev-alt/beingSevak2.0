import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timers = useRef(new Map());

  const dismiss = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
    const timer = timers.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timers.current.delete(id);
    }
  }, []);

  const push = useCallback(
    (input) => {
      const toast =
        typeof input === 'string'
          ? { title: input, tone: 'success' }
          : { tone: 'success', ...input };
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const next = { ...toast, id };

      setToasts((current) => [...current.slice(-2), next]);
      timers.current.set(
        id,
        setTimeout(() => dismiss(id), toast.duration || 4200),
      );

      return id;
    },
    [dismiss],
  );

  const value = useMemo(() => push, [push]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {createPortal(
        <div className="studio-toasts" aria-live="polite" aria-atomic="false">
          {toasts.map((toast) => (
            <div className={`studio-toast is-${toast.tone}`} key={toast.id} role="status">
              <i
                className={`fa-solid ${
                  toast.tone === 'error'
                    ? 'fa-triangle-exclamation'
                    : toast.tone === 'info'
                      ? 'fa-circle-info'
                      : 'fa-circle-check'
                }`}
                aria-hidden="true"
              />
              <div className="studio-toast-main">
                <div className="studio-toast-title">{toast.title}</div>
                {toast.text ? <div className="studio-toast-text">{toast.text}</div> : null}
              </div>
              <button
                type="button"
                className="studio-toast-close"
                onClick={() => dismiss(toast.id)}
                aria-label="Dismiss notification"
              >
                <i className="fa-solid fa-xmark" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>,
        document.body,
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext) || (() => {});
}
