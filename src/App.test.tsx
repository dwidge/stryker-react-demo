import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("renders the main heading and child components", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: /vitest demo app/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /counter component/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /async message component/i })
    ).toBeInTheDocument();
  });
});
