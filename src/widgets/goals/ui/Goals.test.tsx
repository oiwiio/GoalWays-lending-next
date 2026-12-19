import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ALL_CATEGORIES, goalsMock as goals } from "@/entities/goal";
import { fetchJson } from "@/shared/api";
import { useGoalsFilter } from "@/features/filter-goals";
import { Goals } from "./Goals";

vi.mock("@/shared/api", async (orig) => ({
  ...(await orig<typeof import("@/shared/api")>()),
  fetchJson: vi.fn(),
}));

function renderGoals(initial = goals) {
  const client = new QueryClient({
    defaultOptions: { queries: { staleTime: 60_000, retry: false } },
  });
  return render(
    <QueryClientProvider client={client}>
      <Goals initialGoals={initial} />
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  useGoalsFilter.setState({ activeCategory: ALL_CATEGORIES });
  vi.mocked(fetchJson).mockReset();
});

describe("Goals", () => {
  it("показывает цели из SSR-данных и категории", () => {
    renderGoals();
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(goals.length);
    expect(screen.getByRole("button", { name: "Финансы" })).toBeInTheDocument();
    expect(fetchJson).not.toHaveBeenCalled();
  });

  it("фильтр оставляет цели выбранной категории", () => {
    renderGoals();
    fireEvent.click(screen.getByRole("button", { name: "Здоровье" }));
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(2);
    expect(screen.getByRole("button", { name: "Здоровье" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("при ошибке обновления показывает сообщение", async () => {
    vi.mocked(fetchJson).mockRejectedValue(new Error("HTTP 500"));
    renderGoals();
    fireEvent.click(screen.getByRole("button", { name: "Обновить" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Не удалось загрузить цели");
  });

  it("без начальных данных показывает скелетон загрузки", () => {
    vi.mocked(fetchJson).mockReturnValue(new Promise(() => {}));
    const { container } = renderGoals([]);
    expect(container.querySelector('[aria-busy="true"]')).toBeInTheDocument();
  });
});
