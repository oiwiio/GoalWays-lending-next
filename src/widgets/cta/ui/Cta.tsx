import { downloadLinks } from "@/shared/config";
import { Button } from "@/shared/ui/Button";
import styles from "./Cta.module.css";

export function Cta() {
  return (
    <section className={styles.cta} id="start">
      <div className={`container ${styles.card}`} data-reveal>
        <span className="eyebrow">Готов начать?</span>
        <h2>
          Стань одним из первых
          <br />
          пользователей Goal Ways
        </h2>
        <p>MVP готов к работе. Твой прогресс начинается с одного клика.</p>
        <div className={styles.buttons}>
          <Button compact href={downloadLinks.drive.href} rel="noopener">
            ⬇ {downloadLinks.drive.label}
          </Button>
          <Button compact variant="ghost" href={downloadLinks.github.href} rel="noopener">
            {downloadLinks.github.label}
          </Button>
        </div>
      </div>
      <div className={styles.glow} aria-hidden="true" />
    </section>
  );
}
