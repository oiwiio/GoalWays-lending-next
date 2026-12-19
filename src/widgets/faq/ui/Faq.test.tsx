import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { faqMock as faq } from "@/entities/faq";
import { Faq } from "./Faq";

describe("Faq", () => {
  it("вопросы свёрнуты и раскрываются", () => {
    const { container } = render(<Faq items={faq} />);
    expect(container.querySelectorAll("details")).toHaveLength(faq.length);
    expect(container.querySelectorAll("details[open]")).toHaveLength(0);
    container.querySelector("details")!.setAttribute("open", "");
    expect(container.querySelectorAll("details[open]")).toHaveLength(1);
  });
});
