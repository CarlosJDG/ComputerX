import { TutorialGrid } from "@/components/tutorial-grid";
import { YOUTUBE_CHANNEL } from "@/lib/tutorials";

export const metadata = {
  title: "Tutoriales y consejos",
  description:
    "Tutoriales y consejos de ComputerX para cuidar tu PC y tus equipos.",
  alternates: { canonical: "/tutoriales" },
};

export default function TutorialesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs tracking-[0.18em] text-cx-cyan uppercase">
            Categoría
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold">
            Tutoriales y consejos
          </h1>
          <p className="mt-2 max-w-2xl text-cx-muted">
            Videos recomendados del canal.
          </p>
        </div>
        <a
          href={YOUTUBE_CHANNEL}
          target="_blank"
          rel="noreferrer"
          className="text-base text-cx-cyan hover:underline"
        >
          Canal de YouTube
        </a>
      </div>
      <TutorialGrid />
    </div>
  );
}
