import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-content flex-col items-start justify-center px-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-500">404</p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-ink-50">Nothing here</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-400">
        This page doesn&apos;t exist. The project you&apos;re after is probably on the home page.
      </p>
      <Link
        href="/"
        className="mt-8 text-sm font-medium text-ink-50 underline decoration-ink-600 underline-offset-4 hover:decoration-accent"
      >
        Back to the portfolio
      </Link>
    </main>
  );
}
