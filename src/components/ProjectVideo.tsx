import { useState } from "react";
import { Play } from "lucide-react";

type ProjectVideoProps = {
  src: string;
  poster: string;
  label: string;
  playLabel: string;
  presentationLabel: string;
};

export const ProjectVideo = ({ src, poster, label, playLabel, presentationLabel }: ProjectVideoProps) => {
  const [playing, setPlaying] = useState(false);

  return (
    <section aria-label={label} className="w-full overflow-hidden border border-brand/60 bg-surface shadow-[0_0_40px_hsl(var(--brand)/0.12)]">
      <div className="flex items-center gap-3 border-b border-brand/30 bg-brand/10 px-4 py-5 md:px-6">
        <Play aria-hidden="true" className="h-6 w-6 shrink-0 text-brand" />
        <h2 className="font-editorial text-2xl uppercase text-foreground md:text-3xl">{presentationLabel}</h2>
      </div>
      <div className="relative flex min-h-48 w-full items-center justify-center">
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
          className="group relative flex w-full items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-brand"
        >
          <img
            src={poster}
            alt={label}
            loading="lazy"
            decoding="async"
            className="max-h-[70vh] w-auto max-w-full object-contain"
          />
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-background/25 transition-colors group-hover:bg-background/10">
            <span className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-brand bg-brand text-brand-foreground shadow-xl transition-transform group-hover:scale-110 md:h-24 md:w-24">
              <Play aria-hidden="true" className="h-8 w-8 translate-x-0.5 fill-current md:h-10 md:w-10" />
            </span>
            <span className="max-w-[90%] border border-brand/50 bg-background/90 px-4 py-2 text-center text-sm font-medium text-foreground">{playLabel}</span>
          </span>
        </button>
      )}
      </div>
    </section>
  );
};
