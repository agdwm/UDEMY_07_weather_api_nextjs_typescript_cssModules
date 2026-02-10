import type { ReactNode } from "react";

const Card = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return <div className={`card ${className ?? ""}`}>{children}</div>;
};

export default Card;
