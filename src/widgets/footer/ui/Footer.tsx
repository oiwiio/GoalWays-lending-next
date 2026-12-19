import { contactEmails } from "@/shared/config";
import { Logo } from "@/shared/ui/Logo";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer} data-reveal>
      <div>
        <Logo size="lg" />
        <p>Платформа для личных целей и прогресса. Версия MVP.</p>
      </div>
      <address className={styles.contactEmails}>
        <h4>Контакты</h4>
        {contactEmails.map((email) => (
          <a key={email} href={`mailto:${email}`}>
            {email}
          </a>
        ))}
      </address>
      <small className={styles.copy}>© 2026 Goal Ways. Все права защищены.</small>
    </footer>
  );
}
