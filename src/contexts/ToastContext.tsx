import React, { createContext, useCallback, useContext, useState } from 'react';

type ToastFn = (message: string, variant?: 'error' | 'success') => void;

const ToastContext = createContext<ToastFn | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<{ id: number; message: string; variant: 'error' | 'success' }[]>([]);

  const showToast: ToastFn = useCallback((message, variant = 'error') => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, variant }]);
    window.setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, 6000);
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div
        className="fixed bottom-24 left-1/2 z-[250] flex max-w-md -translate-x-1/2 flex-col gap-2 px-4 pointer-events-none"
        aria-live="polite"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto rounded-xl px-4 py-3 text-sm font-medium shadow-lg ${
              t.variant === 'error'
                ? 'border border-red-200 bg-red-50 text-red-900'
                : 'border border-emerald-200 bg-emerald-50 text-emerald-900'
            }`}
            role="status"
          >
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastFn {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return (msg) => {
      console.warn('Toast:', msg);
    };
  }
  return ctx;
}
