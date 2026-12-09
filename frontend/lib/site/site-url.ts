/**
 * Lê o endereço público do site (NEXT_PUBLIC_SITE_URL) de forma tolerante:
 * aceita valor sem "https://", com espaços ou com "/" no final.
 * Se o valor for inválido, devolve null em vez de quebrar o build.
 */
export function normalizeSiteUrl(value: string | undefined | null): string | null {
  const raw = value?.trim();
  if (!raw) return null;

  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;

  try {
    const url = new URL(withProtocol);
    if (!url.hostname.includes(".") && url.hostname !== "localhost") return null;
    return url.origin;
  } catch {
    return null;
  }
}

export const siteUrl = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
