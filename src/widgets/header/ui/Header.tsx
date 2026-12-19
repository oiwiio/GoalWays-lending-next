import { Logo } from "@/shared/ui/Logo";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={`container ${styles.header}`}>
      <Logo />
      <nav className={styles.nav} aria-label="Основная навигация">
        <a href="#home">Главная</a>
        <a href="#solution">Решение</a>
        <a href="#goals">Примеры</a>
        <a href="#start">Начать</a>
      </nav>
    </header>
  );
}
