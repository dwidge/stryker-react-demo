import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Counter from "./Counter";

describe("Counter", () => {
  it("renders with initial count of 0", () => {
    render(<Counter />);
    expect(screen.getByTestId("count-display")).toHaveTextContent("0");
  });

  it("increments the count when Increment button is clicked", () => {
    render(<Counter />);
    const incrementButton = screen.getByRole("button", { name: /increment/i });
    const countDisplay = screen.getByTestId("count-display");

    fireEvent.click(incrementButton);
    expect(countDisplay).toHaveTextContent("1");

    fireEvent.click(incrementButton);
    expect(countDisplay).toHaveTextContent("2");
  });

  it("decrements the count when Decrement button is clicked", () => {
    render(<Counter />);
    const decrementButton = screen.getByRole("button", { name: /decrement/i });
    const countDisplay = screen.getByTestId("count-display");

    fireEvent.click(screen.getByRole("button", { name: /increment/i }));
    expect(countDisplay).toHaveTextContent("1");

    fireEvent.click(decrementButton);
    expect(countDisplay).toHaveTextContent("0");

    fireEvent.click(decrementButton);
    expect(countDisplay).toHaveTextContent("-1");
  });

  it("resets the count to 0 when Reset button is clicked", () => {
    render(<Counter />);
    const incrementButton = screen.getByRole("button", { name: /increment/i });
    const resetButton = screen.getByRole("button", { name: /reset/i });
    const countDisplay = screen.getByTestId("count-display");

    fireEvent.click(incrementButton);
    fireEvent.click(incrementButton);
    expect(countDisplay).toHaveTextContent("2");

    fireEvent.click(resetButton);
    expect(countDisplay).toHaveTextContent("0");
  });
});
