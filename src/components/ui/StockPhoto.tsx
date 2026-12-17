import clsx from "clsx";
import Image from "next/image";
import { stockImages, type StockImageKey } from "@/data/images";

/** A licensed stock photo (see CREDITS.md) filling its box: blur placeholder + slow zoom on hover. Size the box with className. */
export function StockPhoto({ image, className, sizes }: { image: StockImageKey; className?: string; sizes: string }) {
  const img = stockImages[image];
  return (
    <div className={clsx("group relative overflow-hidden bg-bg-soft", className)}>
      <Image
        src={img.src}
        alt={img.alt}
        fill
        sizes={sizes}
        placeholder="blur"
        blurDataURL={img.blurDataURL}
        className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] group-hover:scale-105"
      />
    </div>
  );
}
