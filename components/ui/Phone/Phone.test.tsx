import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Phone } from "./Phone";
import { PhoneImage } from "./PhoneImage";

describe("Phone", () => {
  it("рисует children поверх заглушки", () => {
    render(
      <Phone small>
        <span>скрин</span>
      </Phone>,
    );
    expect(screen.getByText("скрин")).toBeInTheDocument();
  });
});

describe("PhoneImage", () => {
  it("кодирует путь и скрывается при ошибке загрузки", () => {
    render(<PhoneImage src="/assets/создание цели.jpg" alt="Скрин" />);
    const img = screen.getByRole("img", { name: "Скрин" });
    expect(img).toHaveAttribute("src", encodeURI("/assets/создание цели.jpg"));
    fireEvent.error(img);
    expect(screen.queryByRole("img", { name: "Скрин" })).toBeNull();
  });
});
