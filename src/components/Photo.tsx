import { photos } from "@/data/photos";

type Props = {
  id: string;
  alt: string;
  sizes?: string;
  className?: string;
  eager?: boolean;
  style?: React.CSSProperties;
  hidden?: boolean;
  peek?: string;
  /** Shown in a tall frame on phones: the 600x1000 portrait crop stands in for the small landscape files. */
  portrait?: boolean;
};

/** A licensed Commons photograph from the registry, with its responsive files. */
export function Photo({ id, alt, sizes = "(max-width: 1023px) 100vw, 50vw", className, eager, style, hidden, peek, portrait }: Props) {
  const p = photos[id];
  if (!p) throw new Error(`Unknown photo ${id}`);
  const largest = p.srcs[p.srcs.length - 1];
  const set: [number, string][] =
    portrait && p.phone ? [[600, p.phone], ...p.srcs.filter(([w]) => w >= 900)] : p.srcs;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={largest[1]}
      srcSet={set.map(([w, src]) => `${src} ${w}w`).join(", ")}
      sizes={sizes}
      width={p.w}
      height={p.h}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager && !hidden ? "high" : undefined}
      decoding="async"
      data-source="stand-in"
      data-subject={p.title}
      style={style}
      hidden={hidden}
      data-peek-for={peek}
    />
  );
}
