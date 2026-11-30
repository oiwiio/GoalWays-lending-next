import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { cards, contacts, links } from "@/content/landing";
import { faq, reviews } from "@/content/mock";
import { Button } from "./Button";
import { Cta } from "./Cta";
import { Faq } from "./Faq";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Logo } from "./Logo";
import { Phone } from "./Phone";
import { PhoneImage } from "./PhoneImage";
import { Reviews } from "./Reviews";
import { Solution } from "./Solution";

describe("статичные секции", () => {
  it("Header: навигация ведёт на якоря", () => {
    render(<Header />);
    expect(screen.getByRole("link", { name: "Примеры" })).toHaveAttribute("href", "#goals");
    expect(screen.getByRole("navigation", { name: "Основная навигация" })).toBeInTheDocument();
  });

  it("Hero: заголовок и кнопка скачивания", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "умный помощник в достижении целей",
    );
    expect(screen.getByRole("link", { name: "Скачать" })).toHaveAttribute("href", "#start");
  });

  it("Solution: карточки из content", () => {
    render(<Solution />);
    expect(screen.getAllByRole("listitem")).toHaveLength(cards.length);
  });

  it("Cta: ссылки на APK берутся из content", () => {
    render(<Cta />);
    expect(screen.getByRole("link", { name: new RegExp(links.drive.label) })).toHaveAttribute(
      "href",
      links.drive.href,
    );
    expect(screen.getByRole("link", { name: links.github.label })).toHaveAttribute(
      "href",
      links.github.href,
    );
  });

  it("Footer: контакты как mailto", () => {
    render(<Footer />);
    for (const m of contacts)
      expect(screen.getByRole("link", { name: m })).toHaveAttribute("href", `mailto:${m}`);
  });

  it("Reviews: показывает отзывы", () => {
    render(<Reviews items={reviews} />);
    for (const r of reviews) expect(screen.getByText(r.name)).toBeInTheDocument();
  });

  it("Faq: вопросы свёрнуты и раскрываются", () => {
    const { container } = render(<Faq items={faq} />);
    expect(container.querySelectorAll("details")).toHaveLength(faq.length);
    expect(container.querySelectorAll("details[open]")).toHaveLength(0);
    container.querySelector("details")!.setAttribute("open", "");
    expect(container.querySelectorAll("details[open]")).toHaveLength(1);
  });
});

describe("общие компоненты", () => {
  it("Button: ссылка с href и rel", () => {
    render(
      <Button href="#x" rel="noopener">
        Текст
      </Button>,
    );
    const a = screen.getByRole("link", { name: "Текст" });
    expect(a).toHaveAttribute("href", "#x");
    expect(a).toHaveAttribute("rel", "noopener");
  });

  it("Logo: размер lg увеличивает иконку", () => {
    const { container } = render(<Logo size="lg" />);
    expect(container.querySelector("img")).toHaveAttribute("width", "40");
  });

  it("Phone: рисует children поверх заглушки", () => {
    render(
      <Phone small>
        <span>скрин</span>
      </Phone>,
    );
    expect(screen.getByText("скрин")).toBeInTheDocument();
  });

  it("PhoneImage: кодирует путь и скрывается при ошибке загрузки", () => {
    render(<PhoneImage src="/assets/создание цели.jpg" alt="Скрин" />);
    const img = screen.getByRole("img", { name: "Скрин" });
    expect(img).toHaveAttribute("src", encodeURI("/assets/создание цели.jpg"));
    fireEvent.error(img);
    expect(screen.queryByRole("img", { name: "Скрин" })).toBeNull();
  });
});
