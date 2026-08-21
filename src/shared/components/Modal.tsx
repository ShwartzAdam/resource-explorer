import { useEffect, useRef, type FormEvent, type ReactNode } from "react";
import "./Modal.css";

const FOCUSABLE_SELECTOR = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
}

interface ModalAction {
  label: string;
  onClick?: () => void;
  tone?: "primary" | "danger";
  disabled?: boolean;
}

interface ModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
  secondaryAction?: ModalAction;
  primaryAction?: ModalAction;
}

export function Modal({ title, onClose, children, onSubmit, secondaryAction, primaryAction }: ModalProps) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const panelRef = useRef<HTMLDivElement>(null);

  // Subscribes once instead of depending on `onClose` directly, since callers
  // typically pass a fresh inline closure each render. Also traps Tab focus
  // inside the panel and restores it to whatever triggered the modal on
  // close, since the overlay would otherwise let focus escape to the page
  // behind it.
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    getFocusableElements(panel!)[0]?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab" || !panel) return;

      const focusable = getFocusableElements(panel);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, []);

  const footer = (secondaryAction || primaryAction) && (
    <div className="modal__footer">
      {secondaryAction && (
        <button
          type="button"
          className="modal__action"
          onClick={secondaryAction.onClick}
          disabled={secondaryAction.disabled}
        >
          {secondaryAction.label}
        </button>
      )}
      {primaryAction && (
        <button
          type={onSubmit ? "submit" : "button"}
          className={`modal__action modal__action--${primaryAction.tone ?? "primary"}`}
          onClick={onSubmit ? undefined : primaryAction.onClick}
          disabled={primaryAction.disabled}
        >
          {primaryAction.label}
        </button>
      )}
    </div>
  );

  return (
    <div className="modal__overlay" onClick={onClose}>
      <div
        ref={panelRef}
        className="modal__panel"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal__header">
          <h2>{title}</h2>
          <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        {onSubmit ? (
          <form onSubmit={onSubmit}>
            {children}
            {footer}
          </form>
        ) : (
          <>
            {children}
            {footer}
          </>
        )}
      </div>
    </div>
  );
}
