import { whyShop } from "@/data/site";

export function WhyShop() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-wider text-accent">Why APATA Gadgets</p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Why shop with us?</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyShop.map(({ icon: Icon, title, body }) => (
            <li key={title} className="rounded-2xl border border-mist bg-canvas p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <h3 className="mt-5 text-lg font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-body">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
