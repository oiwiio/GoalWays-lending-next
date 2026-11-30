import { links } from "@/content/landing";
import { Button } from "@/components/ui/Button";
import s from "./Cta.module.css";

export function Cta() {
  return (
    <section className={s.cta} id="start">
      <div className={`container ${s.card}`} data-reveal>
        <span className="eyebrow">Готов начать?</span>
        <h2>
          Стань одним из первых
          <br />
          пользователей Goal Ways
        </h2>
        <p>MVP готов к работе. Твой прогресс начинается с одного клика.</p>
        <div className={s.btns}>
          <Button compact href={links.drive.href} rel="noopener">
            ⬇ {links.drive.label}
          </Button>
          <Button compact variant="ghost" href={links.github.href} rel="noopener">
            {links.github.label}
          </Button>
        </div>
      </div>
      <div className={s.glow} aria-hidden="true" />
    </section>
  );
}
