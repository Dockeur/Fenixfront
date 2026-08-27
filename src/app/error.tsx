"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_#fffaf3_0%,_#f8fafc_40%,_#eef6fb_100%)] px-4">
      <div className="w-full max-w-xl rounded-[28px] border border-red-200 bg-white p-8 text-center shadow-[0_20px_50px_rgba(15,23,42,0.08)] sm:p-10">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-3xl">⚠️</div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600">Erreur applicative</p>
        <h1 className="mt-3 text-3xl font-black text-slate-900">Une erreur est survenue</h1>
        <p className="mt-3 text-base leading-7 text-slate-600">
          Le site a rencontré un souci inattendu. Vous pouvez réessayer immédiatement ou revenir à l’accueil.
        </p>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-full bg-[#357E96] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#2b647b]"
          >
            Réessayer
          </button>
          <a
            href="/"
            className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
          >
            Accueil
          </a>
        </div>
      </div>
    </main>
  );
}
