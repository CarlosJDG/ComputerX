export const YOUTUBE_CHANNEL = "https://www.youtube.com/@innovateaprendiendo7580";

export const TUTORIALS: { title: string; url: string }[] = [
  {
    title: "Mejor configuración del panel de NVIDIA para jugar",
    url: "https://youtu.be/DqdPBrf2e3Y",
  },
  {
    title: "Cómo configurar la curva de ventilación de tu GPU",
    url: "https://youtu.be/Bln0EhWGPEE",
  },
  {
    title: "Google Chrome consume mucha RAM: ajústalo",
    url: "https://youtu.be/uA7pOa8ncGM",
  },
  {
    title: "Actualiza los chipset drivers de AMD correctamente",
    url: "https://youtu.be/x5sK_mLiSlI",
  },
  {
    title: "Cómo instalar drivers NVIDIA correctamente",
    url: "https://youtu.be/ZfGJb7sVJDI",
  },
  {
    title: "Ajustes esenciales para Samsung Galaxy",
    url: "https://youtu.be/2W4Lsuf_l74",
  },
  {
    title: "Tarjeta de crédito, tu aliado económico",
    url: "https://youtu.be/efruGsxRcnY",
  },
  {
    title: "Cómo conectarse remotamente a otra PC",
    url: "https://youtu.be/thWSl1dQi5o",
  },
  {
    title: "Cómo descargar e instalar AnyDesk en PC",
    url: "https://youtu.be/nVdx73z06II",
  },
];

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
