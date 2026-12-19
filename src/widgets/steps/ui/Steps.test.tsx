import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Steps } from "./Steps";

const steps = [1, 2, 3].map((number) => ({
  title: `Шаг ${number}`,
  text: `Текст ${number}`,
  image: `s${number}.jpg`,
  alt: `alt ${number}`,
}));

// Блок «виден» сразу, чтобы заработало автопереключение
class VisibleIO {
  constructor(private cb: IntersectionObserverCallback) {}
  observe() {
    this.cb(
      [{ isIntersecting: true } as IntersectionObserverEntry],
      this as unknown as IntersectionObserver,
    );
  }
  disconnect() {}
  unobserve() {}
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("IntersectionObserver", VisibleIO);
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("Steps", () => {
  it("показывает первый шаг", () => {
    render(<Steps steps={steps} />);
    expect(screen.getByRole("heading", { name: "Шаг 1" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "1" })).toHaveAttribute("aria-selected", "true");
  });

  it("клик по вкладке переключает шаг", () => {
    render(<Steps steps={steps} />);
    fireEvent.click(screen.getByRole("tab", { name: "2" }));
    expect(screen.getByRole("heading", { name: "Шаг 2" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "2" })).toHaveAttribute("aria-selected", "true");
  });

  it("стрелки переключают шаги по кругу", () => {
    render(<Steps steps={steps} />);
    fireEvent.keyDown(screen.getByRole("tab", { name: "1" }), { key: "ArrowLeft" });
    expect(screen.getByRole("heading", { name: "Шаг 3" })).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("tab", { name: "3" }), { key: "ArrowRight" });
    expect(screen.getByRole("heading", { name: "Шаг 1" })).toBeInTheDocument();
  });

  it("автопереключение идёт, пока пользователь ничего не выбрал", () => {
    render(<Steps steps={steps} />);
    act(() => void vi.advanceTimersByTime(5000));
    expect(screen.getByRole("heading", { name: "Шаг 2" })).toBeInTheDocument();
  });

  it("после ручного выбора автопереключение выключается", () => {
    render(<Steps steps={steps} />);
    fireEvent.click(screen.getByRole("tab", { name: "2" }));
    act(() => void vi.advanceTimersByTime(15000));
    expect(screen.getByRole("heading", { name: "Шаг 2" })).toBeInTheDocument();
  });

  it("пауза при наведении курсора", () => {
    const { container } = render(<Steps steps={steps} />);
    fireEvent.mouseEnter(container.querySelector("[aria-labelledby]")!);
    act(() => void vi.advanceTimersByTime(15000));
    expect(screen.getByRole("heading", { name: "Шаг 1" })).toBeInTheDocument();
  });
});
