import { act, fireEvent, render, screen } from "@testing-library/react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
  type MockedFunction,
} from "vitest";

vi.mock("./fetchMessage", () => ({
  fetchMessage: vi.fn(),
}));

import AsyncMessage from "./AsyncMessage";
import { fetchMessage } from "./fetchMessage";
const mockFetchMessage = fetchMessage as MockedFunction<typeof fetchMessage>;

describe("AsyncMessage", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    mockFetchMessage.mockClear();
    mockFetchMessage.mockImplementation(
      () =>
        new Promise((resolve) => {
          setTimeout(() => resolve("Hello from the async world!"), 1000);
        }),
    );
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("renders with initial state (no message, not loading)", () => {
    render(<AsyncMessage />);
    expect(
      screen.getByRole("button", { name: /fetch async message/i }),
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
      "Loading...",
    );
    expect(fetchButton).toHaveTextContent("Fetching...");
    expect(fetchButton).toBeDisabled();
    expect(screen.queryByTestId("async-message")).not.toBeInTheDocument();

    await act(vi.runAllTimersAsync);

    expect(mockFetchMessage).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId("async-message")).toHaveTextContent(
      "Hello from the async world!",
    );
    expect(screen.queryByTestId("loading-status")).not.toBeInTheDocument();
    expect(fetchButton).toHaveTextContent("Fetch Async Message");
    expect(fetchButton).not.toBeDisabled();
  });

  it("shows error message if fetching fails", async () => {
    const errorMsg = "Something went wrong!";
    mockFetchMessage.mockImplementationOnce(() =>
      Promise.reject(new Error(errorMsg)),
    );

    render(<AsyncMessage />);
    const fetchButton = screen.getByRole("button", {
      name: /fetch async message/i,
    });

    fireEvent.click(fetchButton);

    expect(screen.getByTestId("loading-status")).toHaveTextContent(
      "Loading...",
    );
    expect(fetchButton).toHaveTextContent("Fetching...");
    expect(fetchButton).toBeDisabled();

    await act(vi.runAllTimersAsync);

    expect(mockFetchMessage).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId("async-message")).toHaveTextContent(
      "Failed to fetch message.",
    );
    expect(screen.queryByTestId("loading-status")).not.toBeInTheDocument();
    expect(fetchButton).toHaveTextContent("Fetch Async Message");
    expect(fetchButton).not.toBeDisabled();
  });
});
