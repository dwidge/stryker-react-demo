import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import AsyncMessage from "./AsyncMessage";

describe("AsyncMessage", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders with initial state (no message, not loading)", () => {
    render(<AsyncMessage />);
    expect(
      screen.getByRole("button", { name: /fetch async message/i })
    ).toBeInTheDocument();
    expect(screen.queryByTestId("loading-status")).not.toBeInTheDocument();
    expect(screen.queryByTestId("async-message")).not.toBeInTheDocument();
  });

  it("shows loading state and fetches message after delay", async () => {
    render(<AsyncMessage />);
    const fetchButton = screen.getByRole("button", {
      name: /fetch async message/i,
    });

    fireEvent.click(fetchButton);

    expect(screen.getByTestId("loading-status")).toHaveTextContent(
      "Loading..."
    );
    expect(fetchButton).toHaveTextContent("Fetching...");
    expect(fetchButton).toBeDisabled();
    expect(screen.queryByTestId("async-message")).not.toBeInTheDocument();

    await act(vi.runAllTimersAsync);

    expect(screen.getByTestId("async-message")).toHaveTextContent(
      "Hello from the async world!"
    );
    expect(screen.queryByTestId("loading-status")).not.toBeInTheDocument();
    expect(fetchButton).toHaveTextContent("Fetch Async Message");
    expect(fetchButton).not.toBeDisabled();
  });
});
