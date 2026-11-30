import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ScrollReveal } from "./ScrollReveal";

afterEach(() => vi.unstubAllGlobals());

describe("ScrollReveal", () => {
  it("добавляет is-in видимым элементам", () => {
    class IO {
      constructor(private cb: IntersectionObserverCallback) {}
      observe(el: Element) {
        this.cb(
          [{ isIntersecting: true, target: el } as IntersectionObserverEntry],
          this as unknown as IntersectionObserver,
        );
      }
      unobserve() {}
      disconnect() {}
    }
    vi.stubGlobal("IntersectionObserver", IO);
    const { container } = render(<div data-reveal>блок</div>);
    render(<ScrollReveal />, { container: document.body.appendChild(document.createElement("i")) });
    expect(container.querySelector("[data-reveal]")).toHaveClass("is-in");
  });

  it("без IntersectionObserver показывает всё сразу", () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    delete (window as unknown as Record<string, unknown>).IntersectionObserver;
    const { container } = render(<div data-reveal>блок</div>);
    render(<ScrollReveal />, { container: document.body.appendChild(document.createElement("i")) });
    expect(container.querySelector("[data-reveal]")).toHaveClass("is-in");
  });
});
