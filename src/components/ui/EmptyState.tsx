import styles from "./EmptyState.module.scss";

interface EmptyStateProps {
  message: string;
}

const EmptyState = ({ message }: EmptyStateProps) => {
  return (
    <section className={styles["EmptyState"]} role="status">
      <p aria-live="polite">{message}</p>
    </section>
  );
};

export default EmptyState;
