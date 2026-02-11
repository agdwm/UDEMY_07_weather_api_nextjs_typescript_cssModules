import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

interface ErrorMessageProps {
  message: string;
  onDismiss?: () => void;
  children?: ReactNode;
}

const ErrorMessage = ({ message, onDismiss }: ErrorMessageProps) => {
  const alertRef = useRef<HTMLDivElement>(null);

  // Anunciar error a screen readers automáticamente
  useEffect(() => {
    alertRef.current?.focus();
  }, [message]);

  return (
    <div
      ref={alertRef}
      className="error-message"
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
      tabIndex={-1}
    >
      <div className="error-message__content">
        <span className="error-message__icon" aria-hidden="true">
          ⚠️
        </span>
        <p className="error-message__text">{message}</p>
      </div>
      {onDismiss && (
        <button
          className="error-message__close"
          onClick={onDismiss}
          aria-label={`Cerrar: ${message}`}
          type="button"
        >
          <span aria-hidden="true">✕</span>
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
