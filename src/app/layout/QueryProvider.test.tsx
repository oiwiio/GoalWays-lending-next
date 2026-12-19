import { useQueryClient } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { QueryProvider } from "./QueryProvider";

function Probe() {
  return <span>{useQueryClient() ? "client ok" : "no client"}</span>;
}

describe("QueryProvider", () => {
  it("даёт детям доступ к QueryClient", () => {
    render(
      <QueryProvider>
        <Probe />
      </QueryProvider>,
    );
    expect(screen.getByText("client ok")).toBeInTheDocument();
  });
});
