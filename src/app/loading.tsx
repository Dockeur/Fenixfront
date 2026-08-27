import { BookSkeletonGrid } from './components/UiState';

export default function Loading() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 h-8 w-52 animate-pulse rounded-full bg-slate-200" />
        <BookSkeletonGrid count={6} />
      </div>
    </main>
  );
}
