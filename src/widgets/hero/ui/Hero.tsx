import type { ReactNode } from "react";
import { Button } from "@/shared/ui/Button";
import { Phone } from "@/shared/ui/Phone";
import styles from "./Hero.module.css";

/** Первый экран. Шапка приходит снаружи (slot), чтобы виджеты не импортировали друг друга. */
export function Hero({ header }: { header: ReactNode }) {
  return (
    <div className={styles.background}>
      {header}
      <section className={`container ${styles.hero}`} id="home">
        <div className={styles.text}>
          <h1>Goal Ways - умный помощник в достижении целей</h1>
          <p>
            MVP уже доступен! Ставь цели с помощью ИИ или вручную, создавай задачи, настраивай их
            под себя и двигайся к результату без прокрастинации.
          </p>
          <Button href="#start">Скачать</Button>
          <small>Только Android. Быстрая установка</small>
        </div>
        <div className={styles.visual} aria-hidden="true">
          <Phone />
        </div>
      </section>
    </div>
  );
}
