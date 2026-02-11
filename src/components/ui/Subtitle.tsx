import type { ReactNode } from "react";

const Subtitle = ({ children }: { children: ReactNode }) => {
  return <h2 className="Subtitle">{children}</h2>;
};
export default Subtitle;
