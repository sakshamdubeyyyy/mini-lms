import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { AlertTriangle, Trash2 } from "lucide-react";
import Button from "./Button";
const ConfirmContext = createContext(null);
export function useConfirm() {
  return useContext(ConfirmContext);
}
export default function ConfirmProvider({ children }) {
  const [request, setRequest] = useState(null);
  const pending = useRef(null);
  const dialog = useRef(null);
  const confirm = useCallback(
    (message, options = {}) =>
      new Promise((resolve) => {
        if (pending.current) {
          resolve(false);
          return;
        }
        pending.current = resolve;
        setRequest({ message, ...options });
      }),
    [],
  );
  const finish = useCallback((value) => {
    const resolve = pending.current;
    pending.current = null;
    dialog.current?.close();
    setRequest(null);
    resolve?.(value);
  }, []);
  useEffect(() => {
    if (request && !dialog.current.open) dialog.current.showModal();
  }, [request]);
  useEffect(
    () => () => {
      pending.current?.(false);
      pending.current = null;
    },
    [],
  );
  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      <dialog
        ref={dialog}
        aria-labelledby="confirm-title"
        aria-describedby="confirm-description"
        onCancel={(event) => {
          event.preventDefault();
          finish(false);
        }}
        onClose={() => {
          if (pending.current) finish(false);
        }}
        className="fixed inset-0 m-auto w-[calc(100%_-_2rem)] max-w-md rounded-2xl border border-border bg-surface p-6 text-foreground shadow-elevated backdrop:bg-black/60"
      >
        {request && (
          <>
            <div
              className={`mb-4 flex size-12 items-center justify-center rounded-xl ${request.destructive ? "bg-destructive-soft text-destructive" : "bg-warning-soft text-warning"}`}
            >
              {request.destructive ? (
                <Trash2 aria-hidden="true" />
              ) : (
                <AlertTriangle aria-hidden="true" />
              )}
            </div>
            <h2 id="confirm-title" className="text-xl font-semibold">
              {request.title || "Confirm action"}
            </h2>
            <p
              id="confirm-description"
              className="mt-2 break-words text-sm leading-relaxed text-muted-foreground"
            >
              {request.message}
            </p>
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <Button autoFocus variant="outline" onClick={() => finish(false)}>
                Cancel
              </Button>
              <Button
                variant={request.destructive ? "destructive" : "primary"}
                onClick={() => finish(true)}
              >
                {request.label || "Confirm"}
              </Button>
            </div>
          </>
        )}
      </dialog>
    </ConfirmContext.Provider>
  );
}
