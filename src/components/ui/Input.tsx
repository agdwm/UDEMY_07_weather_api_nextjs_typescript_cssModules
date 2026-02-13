import styles from "./Input.module.scss";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

const Input = ({ error = false, className, ...props }: InputProps) => {
  const inputClass = `${styles["Input"]} ${error ? styles["Input--error"] : ""} ${
    className ?? ""
  }`.trim();

  return <input className={inputClass} aria-invalid={error} {...props} />;
};

export default Input;
