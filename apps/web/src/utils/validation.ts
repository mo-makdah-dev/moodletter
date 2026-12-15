export function recipientError(name: string, email: string): string | null {
  if (!name.trim()) return "Enter a recipient name.";
  if (!/^[^\s@]+@(?:example\.(?:com|net|org)|(?:[a-z0-9-]+\.)+test)$/i.test(email.trim())) {
    return "Use a fictional recipient with an example.com, example.net, example.org, or .test address.";
  }
  return null;
}

export function resolveActionUrl(value: string): URL | null {
  const trimmed = value.trim();
  if (!trimmed || /\s/.test(trimmed)) return null;
  const localPath = (trimmed.startsWith("/") && !trimmed.startsWith("//")) || trimmed.startsWith("#");
  const hasScheme = /^[a-z][a-z\d+.-]*:/i.test(trimmed);
  const target = localPath || hasScheme ? trimmed : trimmed.startsWith("//") ? `https:${trimmed}` : `https://${trimmed}`;
  try {
    // Only local paths may inherit our origin. An incomplete absolute URL such
    // as "https://" must not silently inherit the local server's hostname.
    const url = localPath ? new URL(target, window.location.origin) : new URL(target);
    return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password ? url : null;
  } catch { return null; }
}

export function validActionUrl(value: string): boolean {
  return resolveActionUrl(value) !== null;
}
