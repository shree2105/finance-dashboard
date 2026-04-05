import React, { createContext, useCallback, useContext, useState } from "react";
import { CheckCircle, XCircle, Info, X } from "lucide-react";

const ToastContext = createContext();

let id = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = "success") => {
    const newId = ++id;
    setToasts((t) => [...t, { id: newId, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== newId)), 3000);
  }, []);

  const remove = (tid) => setToasts((t) => t.filter((x) => x.id !== tid));

  const icons = { success: CheckCircle, error: XCircle, info: Info };

  return (
    <ToastContext.Provider value={addToast}>
      {children}
      <div className="toast-container">
        {toasts.map((t) => {
          const Icon = icons[t.type] || Info;
          return (
            <div key={t.id} className={`toast toast--${t.type}`}>
              <Icon size={16} />
              <span>{t.message}</span>
              <button className="toast-close" onClick={() => remove(t.id)}><X size={13} /></button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
