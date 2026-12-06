import { cn } from "@/lib/utils";

/** Editorial cover — unique static image per note. Cards use 720w thumbs. */
export function NoteThumb({
  src,
  alt,
  className,
  priority = false,
  /** Stretch to parent height (featured 2-col); keep 16:9 on small screens. */
  fill = false,
  /** Prefer lightweight card thumb when available. */
  thumbSrc,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fill?: boolean;
  thumbSrc?: string;
}) {
  const displaySrc = thumbSrc || src;
  const sizes = fill
    ? "(min-width: 768px) 50vw, 100vw"
    : "(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw";

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-dominant",
        fill ? "aspect-[16/9] md:aspect-auto md:h-full md:min-h-[280px]" : "aspect-[16/9]",
        className,
      )}
    >
      <img
        src={displaySrc}
        srcSet={thumbSrc && src !== thumbSrc ? `${thumbSrc} 720w, ${src} 1200w` : undefined}
        sizes={thumbSrc ? sizes : undefined}
        alt={alt}
        width={720}
        height={405}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className={cn(
          "object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]",
          fill ? "absolute inset-0 h-full w-full" : "h-full w-full",
        )}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dominant/50 via-transparent to-transparent opacity-80" />
    </div>
  );
}
