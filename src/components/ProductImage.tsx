import Image from "next/image";
import { Camera } from "lucide-react";
import type { Product } from "@/data/types";

/** Shows the real product photo, or a neutral tile until one is added. */
export function ProductImage({
  product,
  className = "",
}: {
  product: Pick<Product, "name" | "image">;
  className?: string;
}) {
  if (product.image) {
    return (
      <div className={`relative ${className}`}>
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
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 bg-canvas text-body/50 ${className}`}
      role="img"
      aria-label={`${product.name} (photo coming soon)`}
    >
      <Camera className="h-8 w-8" strokeWidth={1.5} />
      <span className="text-[11px] font-semibold uppercase tracking-wider">Photo coming soon</span>
    </div>
  );
}
