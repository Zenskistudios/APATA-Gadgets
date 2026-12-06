import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PhoneBack, PhoneSvg } from "./ProductImage";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:grid-cols-2 lg:gap-6 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-canvas px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-ink ring-1 ring-black/5">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            Phones, tablets &amp; laptops
          </p>
          <h1 className="mt-5 text-[2.5rem] font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Find the phone that <span className="text-accent">fits your life.</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-body sm:text-lg">
            Browse iPhone, Samsung, Google Pixel, Tecno and Infinix smartphones,
            plus iPads, laptops and the accessories to go with them, all in one place.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#products"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent"
            >
              Shop Now <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#categories"
              className="inline-flex items-center justify-center rounded-full border border-ink/15 bg-white px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              Explore Phones
            </Link>
          </div>
        </div>

        <div className="relative mx-auto flex h-[340px] w-full max-w-[520px] items-center justify-center sm:h-[440px] lg:h-[520px]">
          <div className="absolute inset-x-6 inset-y-6 rounded-[2.5rem] bg-canvas" aria-hidden />
          <div className="absolute bottom-6 right-6 h-40 w-40 rounded-full bg-accent sm:h-56 sm:w-56" aria-hidden />
          <div className="relative flex h-[88%] items-end gap-3 sm:gap-5" aria-hidden>
            <div className="h-[86%] -rotate-6 self-end">
              <PhoneBack color="#cfc9c0" art="iphone" />
            </div>
            <div className="h-full rotate-3">
              <PhoneSvg color="#2b2b2b" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
