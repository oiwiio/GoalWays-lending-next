import { Button } from "@/components/ui/Button";
import { Header } from "@/components/sections/Header";
import { Phone } from "@/components/ui/Phone";
import s from "./Hero.module.css";

/** Первый экран: градиентный фон, шапка и hero. */
export function Hero() {
  return (
    <div className={s.wrap}>
      <Header />
      <section className={`container ${s.hero}`} id="home">
        <div className={s.text}>
          <h1>Goal Ways - умный помощник в достижении целей</h1>
          <p>
            MVP уже доступен! Ставь цели с помощью ИИ или вручную, создавай задачи, настраивай их
            под себя и двигайся к результату без прокрастинации.
          </p>
          <Button href="#start">Скачать</Button>
          <small>Только Android. Быстрая установка</small>
        </div>
        <div className={s.visual} aria-hidden="true">
          <Phone />
        </div>
      </section>
    </div>
  );
}
