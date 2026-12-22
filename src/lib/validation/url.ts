export function isValidUrl(url: string): boolean {
  if (!url) return false;
  try {
    const u = new URL(url.startsWith("http") ? url : `https://${url}`);
    return ["http:", "https:"].includes(u.protocol);
  } catch { return false; }
}
export function safeHref(url: string): string {
  if (!url) return "#";
  if (/^(https?:|tel:|mailto:)/.test(url)) return url;
  return `https://${url}`;
}
export const telHref = (p: string) => `tel:${p.replace(/\s+/g, "")}`;
export const mailHref = (e: string) => `mailto:${e}`;
