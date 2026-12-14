export function recipientError(name: string, email: string): string | null {
  if (!name.trim()) return "Enter a recipient name.";
  if (!/^[^\s@]+@(?:example\.(?:com|net|org)|(?:[a-z0-9-]+\.)+test)$/i.test(email.trim())) {
    return "Use a fictional recipient with an example.com, example.net, example.org, or .test address.";
  }
  return null;
}

export function validActionUrl(value: string): boolean {
  if (!value.trim()) return false;
  try {
    const url = new URL(value, window.location.origin);
    return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password;
  } catch { return false; }
}
