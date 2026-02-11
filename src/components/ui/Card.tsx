import type { ReactNode } from "react";
import styles from "./Card.module.scss";

const Card = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <div className={`${styles["Card"]} ${className ?? ""}`}>{children}</div>
  );
};

export default Card;
