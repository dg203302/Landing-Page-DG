import { useState } from "react";
import { Play } from "lucide-react";

type ProjectVideoProps = {
  src: string;
  poster: string;
  label: string;
  playLabel: string;
};

export const ProjectVideo = ({ src, poster, label, playLabel }: ProjectVideoProps) => {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative flex min-h-48 w-full items-center justify-center overflow-hidden border border-foreground/15 bg-surface">
      {playing ? (
        <video
          src={src}
          poster={poster}
          controls
          autoPlay
          playsInline
          className="max-h-[70vh] w-auto max-w-full object-contain"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={playLabel}
          className="group relative flex w-full items-center justify-center"
        >
          <img
            src={poster}
            alt={label}
            loading="lazy"
            decoding="async"
            className="max-h-[70vh] w-auto max-w-full object-contain"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-background/45 transition-colors group-hover:bg-background/25">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-foreground/40 bg-background/85 text-foreground transition-transform group-hover:scale-105">
              <Play className="h-6 w-6 translate-x-0.5" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
};
