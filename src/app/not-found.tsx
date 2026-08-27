import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_#fffaf3_0%,_#f8fafc_40%,_#eef6fb_100%)] px-4">
      <div className="w-full max-w-2xl rounded-[30px] border border-slate-200 bg-white/80 p-8 text-center shadow-[0_25px_60px_rgba(15,23,42,0.08)] backdrop-blur-sm sm:p-12">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-orange-100 text-4xl">📚</div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#357E96]">Erreur 404</p>
        <h1 className="mt-4 text-4xl font-black text-slate-900 sm:text-5xl">Page introuvable</h1>
        <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
          La page que vous cherchez n’existe plus, a été déplacée ou n’est pas accessible pour le moment.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="rounded-full bg-[#FF7B00] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#e56f00]"
          >
            Retour à l’accueil
          </Link>
          <Link
            href="/livre"
            className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
          >
            Explorer les livres
          </Link>
        </div>
      </div>
    </main>
  );
}
