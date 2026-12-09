import { describe, expect, it } from "vitest";
import { escapeHtml } from "./escapeHtml";

describe("escapeHtml", () => {
  it("escapes a script tag used in the No-Pay print report", () => {
    expect(escapeHtml("<script>alert(1)</script>")).toBe(
      "&lt;script&gt;alert(1)&lt;/script&gt;"
    );
  });

  it("escapes quotes and ampersands", () => {
    expect(escapeHtml(`Tom & "Jerry" <'x'>`)).toBe(
      "Tom &amp; &quot;Jerry&quot; &lt;&#39;x&#39;&gt;"
    );
  });

  it("stringifies empty values", () => {
    expect(escapeHtml(null)).toBe("");
    expect(escapeHtml(undefined)).toBe("");
  });
});
