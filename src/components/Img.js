import Image from "next/image";
import { exists } from "@/lib/assets";
import Icon from "./Icon";

// next/image (fill). Missing photo -> clean placeholder, never a broken image.
export default function Img({ src, alt = "", sizes, priority = false, quality = 72, className = "", bare = false }) {
  if (!exists(src)) return bare ? null : <div role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true} className="absolute inset-0 grid place-items-center bg-cream text-[#d9c9ae]"><Icon n="image" className="h-7 w-7" /></div>;
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} quality={quality} className={`object-cover ${className}`} />;
}
