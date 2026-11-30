import { contacts } from "@/content/landing";
import { Logo } from "@/components/ui/Logo";
import s from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={s.footer} data-reveal>
      <div>
        <Logo size="lg" />
        <p>Платформа для личных целей и прогресса. Версия MVP.</p>
      </div>
      <address className={s.contacts}>
        <h4>Контакты</h4>
        {contacts.map((m) => (
          <a key={m} href={`mailto:${m}`}>
            {m}
          </a>
        ))}
      </address>
      <small className={s.copy}>© 2026 Goal Ways. Все права защищены.</small>
    </footer>
  );
}
