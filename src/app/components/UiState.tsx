import Link from 'next/link';

export function NetworkState({
  title = 'Connexion perturbée',
  message = 'Nous n’avons pas pu récupérer les données. Vérifiez votre connexion puis réessayez.',
  onRetry,
}: {
  title?: string;
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="flex min-h-[380px] w-full items-center justify-center px-4 py-16">
      <div className="w-full max-w-xl rounded-[28px] border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-orange-50 p-8 text-center shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-3xl shadow-inner">⚠️</div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">Signal réseau</p>
        <h3 className="mt-3 text-2xl font-black text-slate-900">{title}</h3>
        <p className="mt-3 text-base leading-7 text-slate-600">{message}</p>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="rounded-full bg-[#357E96] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#2b647b]"
            >
              Réessayer
            </button>
          )}
          <Link
            href="/"
            className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
          >
            Retour à l’accueil
          </Link>
        </div>
      </div>
    </div>
  );
}

export function BookSkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_18px_45px_rgba(29,42,51,0.06)]"
        >
          <div className="h-[260px] w-full bg-slate-200" />
          <div className="space-y-4 p-5">
            <div className="h-3 w-24 rounded-full bg-slate-200" />
            <div className="h-5 w-3/4 rounded-full bg-slate-200" />
            <div className="h-3 w-full rounded-full bg-slate-200" />
            <div className="h-3 w-5/6 rounded-full bg-slate-200" />
            <div className="flex items-center justify-between pt-2">
              <div className="h-4 w-16 rounded-full bg-slate-200" />
              <div className="h-11 w-11 rounded-full bg-slate-200" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function AuthorSkeletonGrid({ count = 8 }: { count?: number }) {
  return (
    <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm"
        >
          <div className="aspect-[3/4] w-full bg-slate-200" />
          <div className="space-y-3 p-5">
            <div className="h-4 w-2/3 rounded-full bg-slate-200" />
            <div className="h-3 w-1/2 rounded-full bg-slate-200" />
          </div>
        </div>
      ))}
    </div>
  );
}
