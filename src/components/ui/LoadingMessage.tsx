import styles from "./LoadingMessage.module.scss";

interface LoadingMessageProps {
  message?: string;
}

const LoadingMessage = ({
  message = "Cargando clima...",
}: LoadingMessageProps) => {
  return (
    <div className={styles["LoadingMessage"]} role="status" aria-live="polite">
      <span aria-hidden="true">⏳</span> {message}
    </div>
  );
};

export default LoadingMessage;
