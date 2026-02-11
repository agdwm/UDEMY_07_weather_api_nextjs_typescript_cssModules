import ErrorMessage from "./ErrorMessage";
import LoadingMessage from "./LoadingMessage";
import styles from "./Alert.module.scss";

interface AlertProps {
  error: string | null;
  isPending: boolean;
  onDismissError: () => void;
}

const Alert = ({ error, isPending, onDismissError }: AlertProps) => {
  return (
    <div
      className={styles["Alert"]}
      role="region"
      aria-live="polite"
      aria-atomic="true"
    >
      {error && <ErrorMessage message={error} onDismiss={onDismissError} />}
      {isPending && <LoadingMessage />}
    </div>
  );
};

export default Alert;
