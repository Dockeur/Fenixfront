"use client"

import React, { useEffect, useMemo, useState } from 'react'
import MainLayout from '../components/partials/mainlayout';

import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/src/store/store";
import { fetchAuthors } from "@/src/store/features/author/authorSlice";
import { X, Search, SlidersHorizontal } from 'lucide-react';
import SearchableSelect from '../components/sections/SearchableSelect';
import BookComponent from '../components/bookComponenet';
import { fetchBooks } from '@/src/store/features/book/bookSlice';
import { BookGridSkeleton } from '../components/Skeletons';

interface FilterOption {
  value: string;
  label: string;
}

const Page: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { books, loading, error } = useSelector((state: RootState) => state.books);
  const { authors } = useSelector((state: RootState) => state.authors);

  const [searchText, setSearchText] = useState('');
  const [selectedAuthor, setSelectedAuthor] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const booksPerPage = 6;

  const getUniqueOptions = (data: any[], key: string): FilterOption[] => {
    if (!data) return [];
    const uniqueValues = Array.from(new Set(data.map(item => item[key] as string).filter(Boolean)));
    return uniqueValues
      .sort((a, b) => a.localeCompare(b))
      .map(value => ({ value: String(value), label: String(value) }));
  };

  const categoryOptions = useMemo(() => getUniqueOptions(books, 'category'), [books]);
  const statusOptions = useMemo(() => getUniqueOptions(books, 'status'), [books]);
 const authorOptions = useMemo(() =>
    authors.map(author => ({
        value: String(author.id),
        label: author.name
    })).sort((a, b) => a.label.localeCompare(b.label)),
    [authors]
);

  const filteredBooks = useMemo(() => {
    let result = [...books];

    if (searchText) {
      const searchLower = searchText.toLowerCase();
      result = result.filter(book =>
        book.title?.toLowerCase().includes(searchLower) ||
        book.description?.toLowerCase().includes(searchLower)
      );
    }

    if (selectedAuthor) {
      result = result.filter(book =>
        book.authors?.some(a => String(a.id) === selectedAuthor)
      );
    }

    if (selectedCategory) {
      result = result.filter(book => book.category === selectedCategory);
    }

    if (selectedStatus) {
      result = result.filter(book => book.status === selectedStatus);
    }

    return result;
  }, [books, searchText, selectedAuthor, selectedCategory, selectedStatus]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchText, selectedAuthor, selectedCategory, selectedStatus]);

  const indexOfLastBook = currentPage * booksPerPage;
  const indexOfFirstBook = indexOfLastBook - booksPerPage;
  const currentBooks = filteredBooks.slice(indexOfFirstBook, indexOfLastBook);
  const totalPages = Math.ceil(filteredBooks.length / booksPerPage);

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  useEffect(() => {
    dispatch(fetchBooks());
    dispatch(fetchAuthors());
  }, [dispatch]);

  const resetFilters = () => {
    setSearchText('');
    setSelectedAuthor('');
    setSelectedCategory('');
    setSelectedStatus('');
  };

  const hasActiveFilters = searchText || selectedAuthor || selectedCategory || selectedStatus;

  if (error) {
    return (
      <MainLayout>
        <div className="flex min-h-[60vh] items-center justify-center px-4 pt-28">
          <div className="w-full max-w-lg rounded-2xl border border-red-200 bg-gradient-to-br from-red-50 via-white to-orange-50 p-8 text-center shadow-xl">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
              <span className="text-2xl">⚠️</span>
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-red-600">Connexion perturbée</p>
            <h3 className="mt-3 text-xl font-black text-[var(--fenix-text)]">Impossible de charger le catalogue</h3>
            <p className="mt-2 text-sm text-[var(--fenix-muted)]">{String(error)}</p>
            <button
              onClick={() => { dispatch(fetchBooks()); dispatch(fetchAuthors()); }}
              className="mt-6 rounded-xl bg-[var(--fenix-blue)] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--fenix-blue-dark)] active:scale-95"
            >
              Réessayer
            </button>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <div className="bg-[radial-gradient(circle_at_top,_#fffaf3_0%,_#f9fafb_35%,_#eef5f8_100%)]">
      <MainLayout>
        <div className='pt-[72px] pb-10 lg:pt-[168px]'>
          <div className='flex w-full items-center justify-center bg-gradient-to-r from-[#1a2d36] to-[var(--fenix-blue-dark)] px-4 py-16 shadow-xl'>
            <div className="mx-auto max-w-6xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--fenix-orange-soft)]">Notre catalogue</p>
              <h1 className='mt-3 text-3xl font-black sm:text-4xl lg:text-5xl text-white'>Découvrez nos livres</h1>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-white/70 sm:text-base">
                Une sélection curatée pour les amoureux de la lecture, des beaux textes et des auteurs inspirants.
              </p>
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-7xl -mt-8 items-center justify-center px-4 pb-10">
            <div className="w-full rounded-2xl border border-[var(--fenix-border)] bg-white/95 p-5 shadow-xl backdrop-blur-sm sm:p-7 lg:p-8">
              <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--fenix-blue)]">Filtrer</p>
                  <h2 className="mt-1 text-lg font-black text-[var(--fenix-text)]">Trouvez votre prochain coup de cœur</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600 transition hover:border-[var(--fenix-blue)] hover:text-[var(--fenix-blue)] md:hidden"
                  >
                    <SlidersHorizontal size={14} />
                    Filtres
                  </button>
                  {hasActiveFilters && (
                    <button
                      onClick={resetFilters}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-bold text-red-600 transition hover:bg-red-100"
                    >
                      <X size={14} />
                      Réinitialiser
                    </button>
                  )}
                </div>
              </div>

              <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-12 text-sm text-[var(--fenix-text)] outline-none transition duration-200 placeholder:text-slate-400 focus:border-[var(--fenix-blue)] focus:ring-2 focus:ring-[var(--fenix-blue)]/10"
                  placeholder="Rechercher un titre, un auteur..."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                />
                {searchText && (
                  <button onClick={() => setSearchText('')} className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600">
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className={`mt-5 grid w-full gap-4 md:grid-cols-3 ${showFilters ? 'grid-cols-1' : 'hidden md:grid'}`}>
                <SearchableSelect
                  label="Auteur"
                  placeholder="Tous les auteurs"
                  options={authorOptions}
                  value={selectedAuthor}
                  onChange={setSelectedAuthor}
                />
                <SearchableSelect
                  label="Catégorie"
                  placeholder="Toutes les catégories"
                  options={categoryOptions}
                  value={selectedCategory}
                  onChange={setSelectedCategory}
                />
                <SearchableSelect
                  label="Statut"
                  placeholder="Tous les statuts"
                  options={statusOptions}
                  value={selectedStatus}
                  onChange={setSelectedStatus}
                />
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-7xl px-4 pb-10">
            {loading && filteredBooks.length === 0 ? (
              <BookGridSkeleton count={6} />
            ) : (
              <>
                {filteredBooks.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 px-6 py-12 text-center shadow-sm">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--fenix-orange-light)]">
                      <span className="text-2xl">📖</span>
                    </div>
                    <p className="text-xl font-black text-[var(--fenix-text)]">Aucun livre trouvé</p>
                    <p className="mt-2 text-sm text-[var(--fenix-muted)]">Essayez d'autres filtres ou réinitialisez la recherche.</p>
                    <button onClick={resetFilters} className="mt-5 rounded-xl bg-[var(--fenix-blue)] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--fenix-blue-dark)] active:scale-95">
                      Effacer les filtres
                    </button>
                  </div>
                ) : (
                  <>
                    <p className="mb-4 text-sm text-[var(--fenix-muted)]">
                      <span className="font-bold text-[var(--fenix-text)]">{filteredBooks.length}</span> livre{filteredBooks.length > 1 ? 's' : ''} trouvé{filteredBooks.length > 1 ? 's' : ''}
                    </p>
                    <div className="grid w-full grid-cols-1 gap-6 pb-12 sm:grid-cols-2 lg:grid-cols-3">
                      {currentBooks.map(book => (
                        <BookComponent
                          key={book?.id}
                          id={book?.id}
                          niveau={book.status}
                          title={book.title}
                          img={book.image}
                        />
                      ))}
                    </div>
                    {totalPages > 1 && (
                      <div className="mb-8 flex flex-wrap justify-center gap-2">
                        <button
                          onClick={() => paginate(currentPage - 1)}
                          disabled={currentPage === 1}
                          className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                            currentPage === 1
                              ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-[var(--fenix-blue)] hover:text-[var(--fenix-blue)]'
                          }`}
                        >
                          Précédent
                        </button>
                        {pageNumbers.map(number => (
                          <button
                            key={number}
                            onClick={() => paginate(number)}
                            className={`h-10 w-10 rounded-xl border text-sm font-semibold transition ${
                              currentPage === number
                                ? 'border-[var(--fenix-blue)] bg-[var(--fenix-blue)] text-white shadow-md'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-[var(--fenix-orange)] hover:text-[var(--fenix-orange)]'
                            }`}
                          >
                            {number}
                          </button>
                        ))}
                        <button
                          onClick={() => paginate(currentPage + 1)}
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
              </>
            )}
          </div>

        </div>
      </MainLayout>
    </div>
  );
}

export default Page;
