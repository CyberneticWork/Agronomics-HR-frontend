const SAFE_PROTOCOLS = new Set(["http:", "https:", "blob:"]);

/** True when a navigation URL is http(s) or blob. javascript: and data: are rejected. */
export function isSafeNavigationUrl(url) {
  const value = String(url ?? "").trim();
  if (!value || value.startsWith("//") || /^\s*javascript:/i.test(value) || /^\s*data:/i.test(value)) {
    return false;
  }
  try {
    const base =
      typeof window !== "undefined" && window.location?.origin
        ? window.location.origin
        : "https://localhost";
    const parsed = new URL(value, base);
    return SAFE_PROTOCOLS.has(parsed.protocol);
  } catch {
    return false;
  }
}

/** Open a URL in a new tab only when the scheme is allowed. */
export function openSafeUrl(url) {
  if (!isSafeNavigationUrl(url)) return false;
  const opened = window.open(url, "_blank", "noopener,noreferrer");
  if (opened) opened.opener = null;
  return true;
}
