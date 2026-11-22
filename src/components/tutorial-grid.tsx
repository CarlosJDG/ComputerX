import { TUTORIALS, youtubeId } from "@/lib/tutorials";

export function TutorialGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {TUTORIALS.map((video) => {
        const id = youtubeId(video.url);
        return (
          <article
            key={video.url}
            className="overflow-hidden rounded-2xl border border-white/10 bg-black/30"
          >
            {id ? (
              <iframe
                className="aspect-video w-full"
                src={`https://www.youtube-nocookie.com/embed/${id}`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : null}
            <a
              href={video.url}
              target="_blank"
              rel="noreferrer"
              className="block px-4 py-3 text-base text-cx-cyan hover:underline"
            >
              {video.title}
            </a>
          </article>
        );
      })}
    </div>
  );
}
