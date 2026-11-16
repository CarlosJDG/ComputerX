/** Videos del canal. Agrega el enlace de YouTube y aparece embebido en inicio. */
export const TUTORIALS: { title: string; url: string }[] = [];

export function youtubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      return parsed.pathname.replace(/^\//, "").split("/")[0] || null;
    }
    const watch = parsed.searchParams.get("v");
    if (watch) return watch;
    const embed = parsed.pathname.match(/\/embed\/([^/]+)/);
    return embed?.[1] ?? null;
  } catch {
    return null;
  }
}
