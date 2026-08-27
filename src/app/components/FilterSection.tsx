"use client"

import React, { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import Image from 'next/image';
import axios from 'axios';
import { X, Search, SlidersHorizontal } from 'lucide-react';

import { RootState, AppDispatch } from '@/src/store/store';
import { fetchAuthors } from '@/src/store/features/author/authorSlice';
import { Author } from '@/src/store/features/author/authorSlice';
import { fetchBooks } from '@/src/store/features/book/bookSlice';
import { Book } from '@/src/store/features/book/bookSlice';
import { API_URL, API_URLE } from './Url';
import SearchableSelect from './sections/SearchableSelect';

interface FilterOption {
    label: string;
    value: string;
}

export interface Count {
    authors_count: number;
    books_count: number;
}

const Filter: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const router = useRouter();

    const allbooks = useSelector((state: RootState) => state.books.books) as Book[];
    const authorsState = useSelector((state: RootState) => state.authors.authors);

    const [searchText, setSearchText] = useState('');
    const [selectedAuthor, setSelectedAuthor] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [showFilters, setShowFilters] = useState(false);
    const [countData, setCountData] = useState<Count | null>(null);
    const itemsPerPage = 6;

    useEffect(() => {
        dispatch(fetchAuthors());
        dispatch(fetchBooks());

        const getCounts = async () => {
            try {
                const response = await axios.get(`${API_URL}/count`);
                setCountData(response.data);
            } catch (error) {
                console.error('Erreur lors de la récupération des statistiques:', error);
            }
        };
        getCounts();
    }, [dispatch]);

    const categoryOptions = useMemo(() => {
        if (!allbooks) return [];
        const unique = Array.from(new Set(allbooks.map(b => b.category).filter(Boolean)));
        return [
            { label: 'Toutes les catégories', value: '' },
            ...unique.sort().map(v => ({ label: v!, value: v! }))
        ];
    }, [allbooks]);

    const statusOptions = useMemo(() => {
        if (!allbooks) return [];
        const unique = Array.from(new Set(allbooks.map(b => b.status).filter(Boolean)));
        return [
            { label: 'Tous les statuts', value: '' },
            ...unique.sort().map(v => ({ label: v!, value: v! }))
        ];
    }, [allbooks]);

    const authorOptions = useMemo(() => {
        const list = Array.isArray(authorsState) ? authorsState : [];
        return [
            { label: 'Tous les auteurs', value: '' },
            ...list
                .map((a: Author) => ({
                    label: a?.name,
                    value: String(a?.id)
                }))
                .sort((a, b) => (a.label ?? '').localeCompare(b.label ?? ''))
        ];
    }, [authorsState]);

   const filteredBooks = useMemo(() => {
    let result = Array.isArray(allbooks) ? [...allbooks] : [];

    if (searchText) {
        const lower = searchText.toLowerCase();

        result = result.filter(b =>
            b.title?.toLowerCase().includes(lower) ||
            b.description?.toLowerCase().includes(lower)
        );
    }

    if (selectedAuthor) {
        result = result.filter(b =>
            b.authors?.some(a => String(a.id) === selectedAuthor)
        );
    }

    if (selectedCategory) {
        result = result.filter(
            b => b.category === selectedCategory
        );
    }

    if (selectedStatus) {
        result = result.filter(
            b => b.status === selectedStatus
        );
    }

    return result;
}, [
    allbooks,
    searchText,
    selectedAuthor,
    selectedCategory,
    selectedStatus
]);
    useEffect(() => {
        setCurrentPage(1);
    }, [searchText, selectedAuthor, selectedCategory, selectedStatus]);

    const totalPages = Math.ceil(filteredBooks.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentBooks = filteredBooks.slice(startIndex, startIndex + itemsPerPage);

    const handlePageChange = (pageNumber: number) => {
        if (pageNumber < 1 || pageNumber > totalPages) return;
        setCurrentPage(pageNumber);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const resetFilters = () => {
        setSearchText('');
        setSelectedAuthor('');
        setSelectedCategory('');
        setSelectedStatus('');
    };

    const hasActiveFilters = searchText || selectedAuthor || selectedCategory || selectedStatus;

    return (
        <div className='w-full opacitybackcolor h-auto'>
            <div className='w-full container flex flex-col mx-auto justify-center'>

                <div className="w-full h-auto bg_gray transform rounded-md shadow-xl xl:-translate-y-20 -translate-y-40 pt-10 pb-10 xl:pb-10 xl:px-20 md:px-10 px-5 flex flex-col gap-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">Filtrer</p>
                            <h2 className="mt-1 text-lg font-black text-white">Trouvez votre prochain coup de cœur</h2>
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/20 md:hidden"
                            >
                                <SlidersHorizontal size={14} />
                                Filtres
                            </button>
                            {hasActiveFilters && (
                                <button
                                    onClick={resetFilters}
                                    className="inline-flex items-center gap-1.5 rounded-xl border border-red-300/30 bg-red-500/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-500/20"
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
                            className="w-full rounded-xl border border-white/20 bg-white py-3.5 pl-12 pr-12 text-sm text-[var(--fenix-text)] outline-none transition duration-200 placeholder:text-slate-400 focus:border-white focus:ring-2 focus:ring-white/30"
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

                    <div className={`mt-2 grid w-full gap-4 md:grid-cols-3 ${showFilters ? 'grid-cols-1' : 'hidden md:grid'}`}>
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

                    <div className="flex lg:flex-row flex-col gap-4 justify-center pt-2">
                        <button
                            className="px-6 py-2.5 border border-white/30 rounded-xl font-bold text-white text-sm transition hover:bg-white/10"
                            onClick={resetFilters}
                        >
                            Réinitialiser
                        </button>
                        <button
                            onClick={() => router.push('/livre')}
                            className="px-6 py-2.5 bg_orange rounded-xl font-bold text-white text-sm transition hover:opacity-90"
                        >
                            Voir tout le catalogue
                        </button>
                    </div>
                </div>

                {filteredBooks.length > 0 ? (
                    <div className='opacitybackcolor pb-20 transform'>
                        <div className='w-full grid xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-3 grid-cols-1 mx-auto gap-6 pb-10'>
                            {currentBooks.map((item) => (
                                <Link
                                    href={`/book/${item.id}`}
                                    key={item.id}
                                    className="group h-[684px] border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer bg-white"
                                >
                                    <div className="h-[75%] w-full relative overflow-hidden">
                                        <Image
                                            src={`${API_URLE}/images/books/${item.image}`}
                                            alt={item.title}
                                            fill
                                            unoptimized
                                            className="object-cover object-center group-hover:scale-110 transition-transform duration-500"
                                        />
                                    </div>
                                    <div className="w-full h-[25%] flex flex-col justify-between p-5">
                                        <div className="flex flex-col gap-2">
                                            <div className="bg-[var(--fenix-orange-light)] text-[var(--fenix-orange)] h-[24px] w-fit rounded-full text-[11px] font-bold text-center flex items-center px-3">
                                                {item.status}
                                            </div>
                                            <p className="font-bold text-[16px] line-clamp-2 group-hover:text-[var(--fenix-orange)] transition-colors">{item.title}</p>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-[13px] font-bold text-[var(--fenix-orange)]">Voir plus</span>
                                            <span className="h-[42px] w-[42px] bg_orange rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                                <Image
                                                    src={`/assets/iconleft.png`}
                                                    width={17}
                                                    height={13}
                                                    alt="Icone"
                                                />
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {totalPages > 1 && (
                            <div className='flex w-full justify-center lg:mt-5 pb-6 gap-2'>
                                <button
                                    onClick={() => handlePageChange(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className={`px-4 py-2 rounded-xl border text-sm font-semibold transition ${currentPage === 1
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
                                        className={`h-10 w-10 rounded-xl border text-sm font-semibold transition ${currentPage === index + 1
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
                                    className={`px-4 py-2 rounded-xl border text-sm font-semibold transition ${currentPage === totalPages
                                        ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400'
                                        : 'border-slate-200 bg-white text-slate-700 hover:border-[var(--fenix-blue)] hover:text-[var(--fenix-blue)]'
                                        }`}
                                >
                                    Suivant
                                </button>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className='pb-36 flex flex-col items-center justify-center transform -translate-y-24 gap-4'>
                        <div className='h-16 w-16 rounded-full bg-[var(--fenix-orange-light)] flex items-center justify-center'>
                            <span className='text-2xl'>📖</span>
                        </div>
                        <p className='text-[18px] font-bold text-center text-[var(--fenix-text)]'>Aucun livre trouvé avec ces critères</p>
                        <button onClick={resetFilters} className="rounded-xl bg-[var(--fenix-blue)] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--fenix-blue-dark)] active:scale-95">
                            Effacer les filtres
                        </button>
                    </div>
                )}

                <div className='w-full flex flex-col container justify-center items-center gap-10 transform -translate-y-5 lg:pb-8 pb-0 text-center'>
                    <div className='h-[3px] w-[77px] orangebackcolor'></div>
                    <p className='color_orange lg:text-[16px] text-[13px] font-bold'>NOUS SOMMES EXPERTS EN LITTÉRATURE DEPUIS PLUS DE 20 ANS</p>
                    <h2 className='text-[30px] font-bold lg:w-[954px] text-center'>Auteurs, ouvrages et événements en chiffres</h2>
                    <div className='flex md:flex-row flex-col gap-10 justify-between font-bold lg:w-[954px]'>
                        <div className='flex flex-col justify-center items-center'>
                            <p className='text-[23px]'>{countData ? countData.authors_count : "0"}</p>
                            <p className='text-[13px] text-gray-500'>Auteurs publiés</p>
                        </div>
                        <div className='flex flex-col justify-center items-center'>
                            <p className='text-[23px]'>{countData ? countData.books_count : "0"}</p>
                            <p className='text-[13px] text-gray-500'>Ouvrages dans le commerce</p>
                        </div>
                        <div className='flex flex-col justify-center items-center'>
                            <p className='text-[23px]'>80</p>
                            <p className='text-[13px] text-gray-500'>Séances de dédicaces <br /> organisées cette année</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Filter;
