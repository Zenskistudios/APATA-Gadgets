import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <p className="text-xs font-bold uppercase tracking-wider text-accent">404</p>
      <h1 className="mt-2 text-3xl font-extrabold text-ink">Page not found</h1>
      <p className="mt-3 text-body">We couldn&apos;t find what you were looking for.</p>
      <Link href="/" className="mt-6 rounded-full bg-ink px-7 py-3 text-sm font-semibold text-white hover:bg-accent">
        Back to home
      </Link>
    </div>
  );
}
