import { Logo } from "@/components/ui/Logo";
import s from "./Header.module.css";

export function Header() {
  return (
    <header className={`container ${s.header}`}>
      <Logo />
      <nav className={s.nav} aria-label="Основная навигация">
        <a href="#home">Главная</a>
        <a href="#solution">Решение</a>
        <a href="#goals">Примеры</a>
        <a href="#start">Начать</a>
      </nav>
    </header>
  );
}
