import styles from "./Header.module.scss";

interface HeaderProps {
  title: string;
  description: string;
}

const Header = ({ title, description }: HeaderProps) => {
  return (
    <header className={styles["Header"]} role="banner">
      <h1 className={styles["Header-title"]}>{title}</h1>
      <p className={styles["Header-description"]}>{description}</p>
    </header>
  );
};

export default Header;
