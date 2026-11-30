import { useQueryClient } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Providers } from "./providers";

function Probe() {
  return <span>{useQueryClient() ? "client ok" : "no client"}</span>;
}

describe("Providers", () => {
  it("даёт детям доступ к QueryClient", () => {
    render(
      <Providers>
        <Probe />
      </Providers>,
    );
    expect(screen.getByText("client ok")).toBeInTheDocument();
  });
});
