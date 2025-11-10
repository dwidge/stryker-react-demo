import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fetchMessage } from "./fetchMessage";

describe("fetchMessage", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("resolves with 'Hello from the async world!' after 1 second", async () => {
    const promise = fetchMessage();

    await vi.runAllTimersAsync();

    await expect(promise).resolves.toBe("Hello from the async world!");
  });
});
