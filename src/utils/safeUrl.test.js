import { afterEach, describe, expect, it, vi } from "vitest";
import { isSafeNavigationUrl, openSafeUrl } from "./safeUrl";

describe("isSafeNavigationUrl", () => {
  it("allows http, https, and blob URLs", () => {
    expect(isSafeNavigationUrl("https://example.com/storage/a.pdf")).toBe(true);
    expect(isSafeNavigationUrl("http://127.0.0.1:8000/storage/a.pdf")).toBe(true);
    expect(isSafeNavigationUrl("blob:http://localhost/8b3c")).toBe(true);
    expect(isSafeNavigationUrl("/storage/a.pdf")).toBe(true);
    expect(isSafeNavigationUrl("https://example.com/storage/my file.pdf")).toBe(true);
    expect(isSafeNavigationUrl("/storage/my file.pdf")).toBe(true);
  });

  it("rejects javascript and data URLs", () => {
    expect(isSafeNavigationUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeNavigationUrl("JavaScript:alert(1)")).toBe(false);
    expect(isSafeNavigationUrl("data:text/html,<script>alert(1)</script>")).toBe(false);
    expect(isSafeNavigationUrl("")).toBe(false);
    expect(isSafeNavigationUrl("   ")).toBe(false);
  });
});

describe("openSafeUrl", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("opens only an allowed URL and drops window.opener", () => {
    const opened = { opener: window };
    const open = vi.spyOn(window, "open").mockReturnValue(opened);

    expect(openSafeUrl("javascript:alert(1)")).toBe(false);
    expect(open).not.toHaveBeenCalled();

    expect(openSafeUrl("https://example.com/file.pdf")).toBe(true);
    expect(open).toHaveBeenCalledWith(
      "https://example.com/file.pdf",
      "_blank",
      "noopener,noreferrer"
    );
    expect(opened.opener).toBeNull();

    expect(openSafeUrl("https://example.com/storage/my file.pdf")).toBe(true);
    expect(open).toHaveBeenCalledWith(
      "https://example.com/storage/my%20file.pdf",
      "_blank",
      "noopener,noreferrer"
    );
  });
});
