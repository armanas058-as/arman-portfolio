import Image from "next/image";
import type { Media } from "@/data/types";
import { Placeholder } from "./Placeholder";
import { InViewVideo } from "./InViewVideo";

type Props = {
  media: Media;
  sizes: string;
  priority?: boolean;
  variant?: number;
  className?: string;
  /** Fill the parent instead of enforcing the media's own aspect ratio. */
  fill?: boolean;
};

/** Renders the real image/video when `src` is set, otherwise a labelled placeholder. */
export function MediaFrame({ media, sizes, priority, variant = 0, className = "", fill = false }: Props) {
  const style = fill ? undefined : { aspectRatio: media.aspect };
  const isVideo = media.kind === "video";

  return (
    <div className={`relative overflow-hidden bg-charcoal ${fill ? "h-full w-full" : ""} ${className}`} style={style}>
      {media.src ? (
        isVideo ? (
          <InViewVideo src={media.src} poster={media.poster} label={media.alt} />
        ) : (
          <Image
            src={media.src}
            alt={media.alt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-expo)] group-hover:scale-[1.04]"
          />
        )
      ) : (
        <Placeholder label={media.alt} expectedPath={media.expectedPath} variant={variant} video={isVideo} />
      )}
    </div>
  );
}
