import { act, fireEvent, screen, renderWithProviders } from "./render";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DemoDiagramEditor } from "@/components/diagram/DemoDiagramEditor";

const storageKey = "cryomap:diagram-theme";

beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  localStorage.removeItem(storageKey);
  act(() =>
    window.dispatchEvent(new StorageEvent("storage", { key: storageKey })),
  );
});

describe("diagram theme", () => {
  it("changes only the canvas, retains the live drawing, and restores the preference on remount", () => {
    const { container, unmount } = renderWithProviders(<DemoDiagramEditor />);
    const toggle = screen.getByRole("button", { name: "Dark diagram" });
    const canvas = container.querySelector("svg[data-diagram-theme]");
    expect(toggle).toHaveAttribute("aria-pressed", "false");
    expect(canvas).toHaveAttribute("data-diagram-theme", "light");

    fireEvent.click(screen.getByRole("button", { name: "+ Add stage" }));
    fireEvent.click(toggle);

    expect(toggle).toHaveAttribute("aria-pressed", "true");
    expect(canvas).toHaveAttribute("data-diagram-theme", "dark");
    expect(toggle.closest("[data-diagram-theme]")).toBeNull();
    expect(screen.getByRole("textbox", { name: "Stage name" })).toHaveValue(
      "50 K",
    );
    expect(localStorage.getItem(storageKey)).toBe("dark");

    unmount();
    const fresh = renderWithProviders(<DemoDiagramEditor />);
    const nextToggle = screen.getByRole("button", { name: "Dark diagram" });
    expect(nextToggle).toHaveAttribute("aria-pressed", "true");
    expect(
      fresh.container.querySelector("svg[data-diagram-theme]"),
    ).toHaveAttribute("data-diagram-theme", "dark");

    fireEvent.click(nextToggle);
    expect(nextToggle).toHaveAttribute("aria-pressed", "false");
    expect(localStorage.getItem(storageKey)).toBe("light");
  });

  it("can still switch the canvas when local storage writes fail", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });
    const { container } = renderWithProviders(<DemoDiagramEditor />);
    const toggle = screen.getByRole("button", { name: "Dark diagram" });
    fireEvent.click(toggle);
    expect(container.querySelector("svg[data-diagram-theme]")).toHaveAttribute(
      "data-diagram-theme",
      "dark",
    );
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-pressed", "false");
  });
});
