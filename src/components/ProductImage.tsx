import Image from "next/image";
import { Cable, Headphones, Plug, BatteryCharging } from "lucide-react";
import type { Product } from "@/data/types";

/**
 * Clean placeholder product renders (SVG) so no external or broken images are
 * used. Swap for real product photography via the `image` field later.
 */
function PhoneSvg({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 200 400" className="h-full w-auto drop-shadow-[0_18px_24px_rgba(0,0,0,0.18)]" role="img" aria-hidden="true">
      <rect x="14" y="6" width="172" height="388" rx="30" fill={color} />
      <rect x="14" y="6" width="172" height="388" rx="30" fill="none" stroke="#111" strokeOpacity="0.15" strokeWidth="2" />
      <rect x="22" y="14" width="156" height="372" rx="24" fill="#111111" />
      <circle cx="140" cy="330" r="62" fill="#e3182b" opacity="0.9" />
      <circle cx="60" cy="110" r="40" fill="#ffffff" opacity="0.08" />
      <rect x="62" y="22" width="76" height="16" rx="8" fill="#000" />
      <rect x="60" y="368" width="80" height="4" rx="2" fill="#fff" opacity="0.5" />
    </svg>
  );
}

function PhoneBack({ color, art }: { color: string; art: Product["art"] }) {
  return (
    <svg viewBox="0 0 200 400" className="h-full w-auto drop-shadow-[0_18px_24px_rgba(0,0,0,0.18)]" role="img" aria-hidden="true">
      <rect x="14" y="6" width="172" height="388" rx="30" fill={color} />
      <rect x="14" y="6" width="172" height="388" rx="30" fill="none" stroke="#111" strokeOpacity="0.18" strokeWidth="2" />
      {art === "iphone" && (
        <g>
          <rect x="30" y="22" width="76" height="76" rx="20" fill="#111" fillOpacity="0.12" stroke="#111" strokeOpacity="0.2" />
          <circle cx="53" cy="45" r="13" fill="#111" />
          <circle cx="83" cy="45" r="13" fill="#111" />
          <circle cx="68" cy="75" r="13" fill="#111" />
          <circle cx="90" cy="76" r="5" fill="#111" opacity="0.5" />
        </g>
      )}
      {art === "galaxy" && (
        <g fill="#111">
          <circle cx="48" cy="48" r="13" />
          <circle cx="48" cy="90" r="13" />
          <circle cx="48" cy="132" r="13" />
          <circle cx="76" cy="48" r="5" opacity="0.5" />
        </g>
      )}
      {art === "pixel" && (
        <g>
          <rect x="14" y="70" width="172" height="52" fill="#111" fillOpacity="0.9" />
          <rect x="26" y="80" width="62" height="32" rx="16" fill="#2a2a2a" />
          <circle cx="46" cy="96" r="11" fill="#111" stroke="#555" />
          <circle cx="72" cy="96" r="9" fill="#111" stroke="#555" />
          <circle cx="152" cy="96" r="7" fill="#2a2a2a" />
        </g>
      )}
      {art === "round" && (
        <g>
          <circle cx="62" cy="62" r="34" fill="#111" fillOpacity="0.9" stroke="#fff" strokeOpacity="0.25" strokeWidth="2" />
          <circle cx="52" cy="52" r="11" fill="#2a2a2a" stroke="#555" />
          <circle cx="76" cy="52" r="11" fill="#2a2a2a" stroke="#555" />
          <circle cx="64" cy="76" r="11" fill="#2a2a2a" stroke="#555" />
        </g>
      )}
      <rect x="78" y="338" width="44" height="6" rx="3" fill="#111" opacity="0.15" />
    </svg>
  );
}

function TabletBack({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 300 400" className="h-full w-auto drop-shadow-[0_18px_24px_rgba(0,0,0,0.18)]" role="img" aria-hidden="true">
      <rect x="14" y="10" width="272" height="380" rx="26" fill={color} />
      <rect x="14" y="10" width="272" height="380" rx="26" fill="none" stroke="#111" strokeOpacity="0.18" strokeWidth="2" />
      <rect x="34" y="28" width="46" height="46" rx="12" fill="#111" fillOpacity="0.12" stroke="#111" strokeOpacity="0.2" />
      <circle cx="49" cy="43" r="8" fill="#111" />
      <circle cx="66" cy="58" r="3" fill="#111" opacity="0.5" />
      <rect x="126" y="360" width="48" height="6" rx="3" fill="#111" opacity="0.15" />
    </svg>
  );
}

function LaptopSvg({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 440 300" className="h-full w-auto drop-shadow-[0_18px_24px_rgba(0,0,0,0.18)]" role="img" aria-hidden="true">
      <rect x="62" y="16" width="316" height="204" rx="14" fill={color} />
      <rect x="62" y="16" width="316" height="204" rx="14" fill="none" stroke="#111" strokeOpacity="0.2" strokeWidth="2" />
      <rect x="72" y="26" width="296" height="184" rx="8" fill="#111111" />
      <clipPath id="laptop-screen"><rect x="72" y="26" width="296" height="184" rx="8" /></clipPath>
      <circle cx="300" cy="190" r="70" fill="#e3182b" opacity="0.9" clipPath="url(#laptop-screen)" />
      <rect x="180" y="34" width="80" height="6" rx="3" fill="#000" />
      <path d="M20 224 H420 L404 252 Q402 258 394 258 H46 Q38 258 36 252 Z" fill={color} />
      <path d="M20 224 H420 L404 252 Q402 258 394 258 H46 Q38 258 36 252 Z" fill="none" stroke="#111" strokeOpacity="0.2" strokeWidth="2" />
      <rect x="186" y="224" width="68" height="8" rx="4" fill="#111" opacity="0.18" />
    </svg>
  );
}

const accessoryIcons = {
  charger: Plug,
  earbuds: Headphones,
  cable: Cable,
  powerbank: BatteryCharging,
};

export function ProductImage({
  product,
  className = "",
}: {
  product: Pick<Product, "art" | "color" | "accessoryIcon" | "name" | "image">;
  className?: string;
}) {
  if (product.image) {
    return (
      <div className={`relative ${className}`} role="img" aria-label={product.name}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="object-contain p-4"
        />
      </div>
    );
  }
  if (product.art === "accessory") {
    const Icon = accessoryIcons[product.accessoryIcon ?? "charger"];
    return (
      <div
        className={`flex items-center justify-center ${className}`}
        role="img"
        aria-label={product.name}
      >
        <span className="flex h-28 w-28 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-black/5">
          <Icon className="h-12 w-12 text-ink" strokeWidth={1.5} />
        </span>
      </div>
    );
  }
  return (
    <div
      className={`flex items-center justify-center py-5 ${className}`}
      role="img"
      aria-label={product.name}
    >
      <div className="flex h-full items-center justify-center gap-0">
        {product.art === "tablet" ? (
          <TabletBack color={product.color} />
        ) : product.art === "laptop" ? (
          <LaptopSvg color={product.color} />
        ) : (
          <PhoneBack color={product.color} art={product.art} />
        )}
      </div>
    </div>
  );
}

export { PhoneSvg, PhoneBack };
