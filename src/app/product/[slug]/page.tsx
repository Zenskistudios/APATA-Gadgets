import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { getProductBySlug, products } from "@/data/products";
import { formatNaira } from "@/lib/format";
import { ProductImage } from "@/components/ProductImage";
import { AvailabilityBadge } from "@/components/AvailabilityBadge";
import { AddToCart } from "@/components/AddToCart";
import { ProductCard } from "@/components/ProductCard";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  return { title: product ? `${product.name} | APATA Gadgets` : "Product | APATA Gadgets" };
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .concat(products.filter((p) => p.category !== product.category && p.id !== product.id))
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Link href="/#products" className="inline-flex items-center gap-1 text-sm font-semibold text-body hover:text-ink">
        <ChevronLeft className="h-4 w-4" /> Back to products
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="rounded-3xl border border-mist bg-white">
          <ProductImage product={product} className="aspect-square [&>div]:h-[80%]" />
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-accent">{product.brand}</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{product.name}</h1>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-ink">{formatNaira(product.price)}</span>
            {product.previousPrice && (
              <span className="text-lg text-body/70 line-through">{formatNaira(product.previousPrice)}</span>
            )}
          </div>
          <div className="mt-3"><AvailabilityBadge status={product.availability} /></div>
          <p className="mt-5 leading-relaxed text-body">{product.description}</p>

          <AddToCart product={product} />

          <dl className="mt-8 divide-y divide-mist rounded-2xl border border-mist bg-white">
            {product.specs.map((s) => (
              <div key={s.label} className="flex justify-between gap-4 px-5 py-3.5 text-sm">
                <dt className="text-body">{s.label}</dt>
                <dd className="font-semibold text-ink">{s.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 rounded-xl bg-canvas px-4 py-3 text-xs text-body ring-1 ring-black/5">
            Demonstration data: price, specifications and availability are placeholders and must be confirmed before sale.
          </p>
        </div>
      </div>

      <section className="mt-16">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink">You may also like</h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {related.map((p) => (
            <li key={p.id}><ProductCard product={p} /></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
