const SAFE_PROTOCOLS = new Set(["http:", "https:", "blob:"]);

function navigationBase() {
  return typeof window !== "undefined" && window.location?.origin
    ? window.location.origin
    : "https://localhost";
}

/** A URL that is safe to open, or null. Spaces in an otherwise valid link are encoded. */
export function safeNavigationUrl(url) {
  const value = String(url ?? "").trim();
  if (!value || value.startsWith("//") || /^\s*javascript:/i.test(value) || /^\s*data:/i.test(value)) {
    return null;
  }
  const base = navigationBase();
  const candidate = value.includes(" ") ? value.replace(/ /g, "%20") : value;
  try {
    const parsed = new URL(candidate, base);
    return SAFE_PROTOCOLS.has(parsed.protocol) ? candidate : null;
  } catch {
    return null;
  }
}

/** True when a navigation URL is http(s) or blob. javascript: and data: are rejected. */
export function isSafeNavigationUrl(url) {
  return safeNavigationUrl(url) !== null;
}

/** Open a URL in a new tab only when the scheme is allowed. */
export function openSafeUrl(url) {
  const safe = safeNavigationUrl(url);
  if (!safe) return false;
  const opened = window.open(safe, "_blank", "noopener,noreferrer");
  if (opened) opened.opener = null;
  return true;
}
