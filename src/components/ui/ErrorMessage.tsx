import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import Button from "./Button";
import styles from "./ErrorMessage.module.scss";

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
      className={styles["ErrorMessage"]}
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
      tabIndex={-1}
    >
      <div className={styles["ErrorMessage-content"]}>
        <span className={styles["ErrorMessage-icon"]} aria-hidden="true">
          ⚠️
        </span>
        <p className={styles["ErrorMessage-text"]}>{message}</p>
      </div>
      {onDismiss && (
        <Button
          variant="ghost"
          onClick={onDismiss}
          aria-label={`Cerrar: ${message}`}
          type="button"
        >
          <span aria-hidden="true">✕</span>
        </Button>
      )}
    </div>
  );
};

export default ErrorMessage;
