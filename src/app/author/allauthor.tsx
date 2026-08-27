'use client';

import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAuthors, Author } from '@/src/store/features/author/authorSlice';
import { RootState, AppDispatch } from '@/src/store/store';
import FilterDropdown, { FilterItem } from '../components/FilterDropdown';
import { getImageUrl } from '../components/Url';
import { X } from 'lucide-react';

const AllAuthor: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { authors, loading, error } = useSelector((state: RootState) => state.authors);

    const [currentPage, setCurrentPage] = useState(1);
    const [selectedLetters, setSelectedLetters] = useState<string[]>([]);
    const itemsPerPage = 8;

    useEffect(() => {
        dispatch(fetchAuthors());
    }, [dispatch]);

    const filtersData: FilterItem[] = useMemo(() => {
        const counts: { [key: string]: number } = {};
        authors.forEach(author => {
            const initial = author.name?.trim().charAt(0).toUpperCase();
            if (initial && /[A-Z]/.test(initial)) {
                counts[initial] = (counts[initial] || 0) + 1;
            }
        });
        return Object.keys(counts).sort().map(initial => ({
            id: initial,
            label: initial,
            count: counts[initial],
        }));
    }, [authors]);

    const filteredAuthors = useMemo(() => {
        if (selectedLetters.length === 0) return authors;
        const selectedSet = new Set(selectedLetters);
        return authors.filter(author => {
            const initial = author.name ? author.name.trim().charAt(0).toUpperCase() : '';
            return selectedSet.has(initial);
        });
    }, [authors, selectedLetters]);

    const handleFilterChange = (newSelectedLetters: string[]) => {
        setSelectedLetters(newSelectedLetters);
        setCurrentPage(1);
    };

    const totalPages = Math.ceil(filteredAuthors.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentAuthors = filteredAuthors.slice(startIndex, startIndex + itemsPerPage);

    const handlePageChange = (pageNumber: number) => {
        setCurrentPage(pageNumber);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (error) {
        return (
            <div className="mx-auto max-w-4xl px-4 py-20">
                <div className="rounded-2xl border border-red-200 bg-gradient-to-br from-red-50 via-white to-orange-50 p-8 text-center shadow-xl">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                        <span className="text-2xl">⚠️</span>
                    </div>
                    <p className="text-xs font-bold uppercase tracking-wider text-red-600">Connexion perturbée</p>
                    <h3 className="mt-3 text-xl font-black text-[var(--fenix-text)]">Impossible de charger les auteurs</h3>
                    <p className="mt-2 text-sm text-[var(--fenix-muted)]">{String(error)}</p>
                    <button
                        type="button"
                        onClick={() => dispatch(fetchAuthors())}
                        className="mt-6 rounded-xl bg-[var(--fenix-blue)] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--fenix-blue-dark)] active:scale-95"
                    >
                        Réessayer
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full bg-[radial-gradient(circle_at_top,_#fffaf3_0%,_#f9fafb_35%,_#eef5f8_100%)]">
            <div className="mx-auto w-full max-w-7xl px-4 pb-10">
                <div className="-mt-8 mb-8">
                    <div className="w-full rounded-2xl border border-[var(--fenix-border)] bg-white/95 p-5 shadow-xl backdrop-blur-sm sm:p-7 lg:p-8">
                        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--fenix-blue)]">Filtrer</p>
                                <h2 className="mt-1 text-lg font-black text-[var(--fenix-text)]">Parcourez nos auteurs</h2>
                            </div>
                            {selectedLetters.length > 0 && (
                                <button
                                    onClick={() => { setSelectedLetters([]); setCurrentPage(1); }}
                                    className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-bold text-red-600 transition hover:bg-red-100"
                                >
                                    <X size={14} />
                                    Réinitialiser
                                </button>
                            )}
                        </div>
                        <FilterDropdown filtersData={filtersData} onFilterChange={handleFilterChange} />
                    </div>
                </div>

                {loading ? (
                    <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {Array.from({ length: 8 }).map((_, index) => (
                            <div key={index} className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                                <div className="aspect-[3/4] w-full bg-slate-200" />
                                <div className="space-y-3 p-5">
                                    <div className="h-4 w-2/3 rounded-full bg-slate-200" />
                                    <div className="h-3 w-1/2 rounded-full bg-slate-200" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : filteredAuthors.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 px-6 py-12 text-center shadow-sm">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--fenix-orange-light)]">
                            <span className="text-2xl">👤</span>
                        </div>
                        <p className="text-xl font-black text-[var(--fenix-text)]">Aucun auteur trouvé</p>
                        <p className="mt-2 text-sm text-[var(--fenix-muted)]">Essayez d&apos;autres filtres ou réinitialisez la recherche.</p>
                        <button
                            onClick={() => { setSelectedLetters([]); setCurrentPage(1); }}
                            className="mt-5 rounded-xl bg-[var(--fenix-blue)] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--fenix-blue-dark)] active:scale-95"
                        >
                            Effacer les filtres
                        </button>
                    </div>
                ) : (
                    <>
                        <p className="mb-4 text-sm text-[var(--fenix-muted)]">
                            <span className="font-bold text-[var(--fenix-text)]">{filteredAuthors.length}</span> auteur{filteredAuthors.length > 1 ? 's' : ''} trouvé{filteredAuthors.length > 1 ? 's' : ''}
                        </p>
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {currentAuthors.map((author: Author) => (
                                <Link
                                    href={`/author/${author.id}`}
                                    key={author.id}
                                    className="group overflow-hidden rounded-2xl border border-[var(--fenix-border)] bg-white shadow-sm transition-all duration-300 hover:shadow-xl"
                                >
                                    <div className="aspect-[3/4] relative overflow-hidden">
                                        <Image
                                            src={getImageUrl('authors', author.imageauthor)}
                                            alt={author.name}
                                            fill
                                            unoptimized
                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                    </div>
                                    <div className="p-5">
                                        <h3 className="font-bold text-[var(--fenix-text)] truncate group-hover:text-[var(--fenix-orange)] transition-colors">{author.name}</h3>
                                        <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--fenix-orange)]">
                                            Découvrir le profil →
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {totalPages > 1 && (
                            <div className="mt-10 flex flex-wrap justify-center gap-2">
                                <button
                                    onClick={() => handlePageChange(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                                        currentPage === 1
                                            ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400'
                                            : 'border-slate-200 bg-white text-slate-700 hover:border-[var(--fenix-blue)] hover:text-[var(--fenix-blue)]'
                                    }`}
                                >
                                    Précédent
                                </button>
                                {Array.from({ length: totalPages }, (_, index) => (
                                    <button
                                        key={index + 1}
                                        onClick={() => handlePageChange(index + 1)}
                                        className={`h-10 w-10 rounded-xl border text-sm font-semibold transition ${
                                            currentPage === index + 1
                                                ? 'border-[var(--fenix-blue)] bg-[var(--fenix-blue)] text-white shadow-md'
                                                : 'border-slate-200 bg-white text-slate-700 hover:border-[var(--fenix-orange)] hover:text-[var(--fenix-orange)]'
                                        }`}
                                    >
                                        {index + 1}
                                    </button>
                                ))}
                                <button
                                    onClick={() => handlePageChange(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                    className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                                        currentPage === totalPages
                                            ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400'
                                            : 'border-slate-200 bg-white text-slate-700 hover:border-[var(--fenix-blue)] hover:text-[var(--fenix-blue)]'
                                    }`}
                                >
                                    Suivant
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default AllAuthor;
