import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Campaign slot: update the copy below for offers, discounts or new arrivals. */
export function PromoBanner() {
  return (
    <section id="deals" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-12 text-white sm:px-12 sm:py-16">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent" aria-hidden />
        <div className="absolute -bottom-24 right-24 h-48 w-48 rounded-full border-[28px] border-white/10" aria-hidden />
        <div className="relative max-w-xl">
          <p className="text-xs font-bold uppercase tracking-wider text-accent">Deals &amp; new arrivals</p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            Special offers and new arrivals will be featured here.
          </h2>
          <p className="mt-4 text-white/70">
            This space is reserved for seasonal campaigns, discounts and the latest phones as they arrive in store.
          </p>
          <Link
            href="#products"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-accent hover:text-white"
          >
            Browse products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
