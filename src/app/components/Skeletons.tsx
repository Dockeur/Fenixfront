import React from "react";

export function BookSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-[var(--fenix-border)] bg-white overflow-hidden shadow-sm">
      <div className="aspect-[3/4] bg-gradient-to-br from-slate-100 to-slate-200" />
      <div className="p-4 space-y-3">
        <div className="h-4 w-3/4 rounded-full bg-slate-200" />
        <div className="h-3 w-1/2 rounded-full bg-slate-100" />
        <div className="flex items-center justify-between">
          <div className="h-5 w-20 rounded-full bg-[var(--fenix-orange)]/20" />
          <div className="h-3 w-16 rounded-full bg-slate-100" />
        </div>
      </div>
    </div>
  );
}

export function BookGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <BookSkeleton key={i} />
      ))}
    </div>
  );
}

export function AuthorSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-[var(--fenix-border)] bg-white p-6 text-center shadow-sm">
      <div className="mx-auto h-24 w-24 rounded-full bg-gradient-to-br from-slate-100 to-slate-200" />
      <div className="mt-4 space-y-2">
        <div className="mx-auto h-4 w-2/3 rounded-full bg-slate-200" />
        <div className="mx-auto h-3 w-1/2 rounded-full bg-slate-100" />
      </div>
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div className="animate-pulse h-[400px] w-full bg-gradient-to-br from-[var(--fenix-blue)]/10 to-slate-100" />
  );
}

export function StatsSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="animate-pulse rounded-2xl border border-[var(--fenix-border)] bg-white p-6 shadow-sm">
          <div className="h-8 w-8 rounded-lg bg-[var(--fenix-blue)]/10" />
          <div className="mt-3 h-6 w-16 rounded-full bg-slate-200" />
          <div className="mt-2 h-3 w-24 rounded-full bg-slate-100" />
        </div>
      ))}
    </div>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="animate-pulse flex items-center gap-4 rounded-xl border border-[var(--fenix-border)] bg-white p-4">
          <div className="h-10 w-10 rounded-full bg-slate-200" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-1/3 rounded-full bg-slate-200" />
            <div className="h-3 w-1/4 rounded-full bg-slate-100" />
          </div>
          <div className="h-6 w-20 rounded-full bg-slate-100" />
        </div>
      ))}
    </div>
  );
}
