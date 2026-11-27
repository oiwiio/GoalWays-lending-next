import type { CSSProperties } from "react";
import { cards, contacts, links } from "@/content/landing";

const delay = (s: string) => ({ "--d": s }) as CSSProperties;

export function Header() {
  return (
    <header className="header container">
      <a className="logo" href="#home" aria-label="Goal Ways">
        <img src="/assets/logo.svg" alt="" width={28} height={28} />
        <span>Goal Ways</span>
      </a>
      <nav className="nav" aria-label="Основная навигация">
        <a href="#home">Главная</a>
        <a href="#solution">Решение</a>
        <a href="#goals">Примеры</a>
        <a href="#start">Начать</a>
      </nav>
    </header>
  );
}

export function Hero() {
  return (
    <section className="hero container" id="home">
      <div className="hero__text">
        <h1>Goal Ways - умный помощник в достижении целей</h1>
        <p>
          MVP уже доступен! Ставь цели с помощью ИИ или вручную, создавай задачи, настраивай их
          под себя и двигайся к результату без прокрастинации.
        </p>
        <a className="btn btn--primary" href="#start">Скачать</a>
        <small>Только Android. Быстрая установка</small>
      </div>
      <div className="phone" aria-hidden="true">
        <div className="phone__screen">
          <i className="l w60" /><i className="l w90" /><i className="l w40 b" />
          <div className="grid3"><i /><i /><i /></div>
          <div className="box" />
        </div>
      </div>
    </section>
  );
}

export function Solution() {
  return (
    <section className="solution container" id="solution">
      <span className="eyebrow" data-reveal>Почему Goal Ways?</span>
      <h2 data-reveal style={delay(".1s")}>
        Прокрастинация мешает жить?<br />Мы знаем решение
      </h2>
      <p className="lead" data-reveal style={delay(".2s")}>
        Откладывать дела легко, а вот начать - сложно. Ручное планирование требует времени и сил,
        а без структуры и правильной постановки целей энтузиазм быстро гаснет. Goal Ways делает
        иначе:
      </p>
      <ul className="cards">
        {cards.map((c, k) => (
          <li className="card" key={c.title} data-reveal style={delay(`${k * 0.12}s`)}>
            <span className="ico" aria-hidden="true">{c.icon}</span>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Cta() {
  return (
    <section className="cta" id="start">
      <div className="cta__card container" data-reveal>
        <span className="eyebrow">Готов начать?</span>
        <h2>Стань одним из первых<br />пользователей Goal Ways</h2>
        <p>MVP готов к работе. Твой прогресс начинается с одного клика.</p>
        <div className="cta__btns">
          <a className="btn btn--primary" href={links.drive.href} rel="noopener">⬇ {links.drive.label}</a>
          <a className="btn btn--ghost" href={links.github.href} rel="noopener">{links.github.label}</a>
        </div>
      </div>
      <div className="glow" aria-hidden="true" />
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer container" data-reveal>
      <div className="footer__brand">
        <a className="logo logo--lg" href="#home">
          <img src="/assets/logo.svg" alt="" width={40} height={40} />
          <span>Goal Ways</span>
        </a>
        <p>Платформа для личных целей и прогресса. Версия MVP.</p>
      </div>
      <address className="footer__contacts">
        <h4>Контакты</h4>
        {contacts.map((m) => (
          <a key={m} href={`mailto:${m}`}>{m}</a>
        ))}
      </address>
      <small className="copy">© 2026 Goal Ways. Все права защищены.</small>
    </footer>
  );
}
