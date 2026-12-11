// Bump this version and push to main to show Vercel auto-redeploy in the demo.
const VERSION = "v1";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-zinc-50 px-6 font-sans dark:bg-black">
      <span className="rounded-full border border-black/10 bg-black/[.04] px-3 py-1 font-mono text-sm text-zinc-600 dark:border-white/15 dark:bg-white/[.06] dark:text-zinc-400">
        deploy {VERSION}
      </span>

      <h1 className="max-w-2xl text-center text-4xl font-semibold tracking-tight text-black dark:text-zinc-50 sm:text-5xl">
        Deployed from GitHub to Vercel V2
      </h1>

      <p className="max-w-md text-center text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        This Next.js app lives in a GitHub repo. Every push to{" "}
        <code className="rounded bg-black/[.06] px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-white/[.08]">
          main
        </code>{" "}
        ships automatically. Pull requests get their own preview URL.
      </p>

      <a
        className="flex h-12 items-center justify-center rounded-full bg-black px-6 text-base font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        href="https://vercel.com/docs/git"
        target="_blank"
        rel="noopener noreferrer"
      >
        How Git deploys work
      </a>
    </div>
  );
}
