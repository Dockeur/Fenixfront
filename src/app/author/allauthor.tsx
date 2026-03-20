'use client';

import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAuthors, Author } from '@/src/store/features/author/authorSlice';
import { RootState, AppDispatch } from '@/src/store/store';
import FilterDropdown, { FilterItem } from '../components/FilterDropdown';
import Newsletter from '../components/newsletter';

const AllAuthor: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { authors, loading, error } = useSelector((state: RootState) => state.authors);

    const [currentPage, setCurrentPage] = useState(1);
    const [selectedLetters, setSelectedLetters] = useState<string[]>([]);
    const itemsPerPage = 8; // Comme votre ancienne version (authorsPerPage)

    useEffect(() => {
        dispatch(fetchAuthors());
    }, [dispatch]);

    // --- Données du Dropdown ---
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

    // --- Filtrage (comme votre useEffect de filtrage) ---
    const filteredAuthors = useMemo(() => {
        if (selectedLetters.length === 0) return authors;
        const selectedSet = new Set(selectedLetters);
        return authors.filter(author => {
            const initial = author.name ? author.name.trim().charAt(0).toUpperCase() : '';
            return selectedSet.has(initial);
        });
    }, [authors, selectedLetters]);

    // Gestion du changement de filtre
    const handleFilterChange = (newSelectedLetters: string[]) => {
        setSelectedLetters(newSelectedLetters);
        setCurrentPage(1); // Reset comme dans votre code
    };

    // ✅ PAGINATION - EXACTEMENT comme votre ancienne version
    const totalPages = Math.ceil(filteredAuthors.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentAuthors = filteredAuthors.slice(startIndex, startIndex + itemsPerPage);

    // ✅ Fonction simple comme handlePageChange
    const handlePageChange = (pageNumber: number) => {
        setCurrentPage(pageNumber);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (error) return <div className="p-10 text-center text-red-500">Erreur: {error}</div>;

    return (
        <div className="w-full min-h-screen bg-gray-50">
            <div className="container mx-auto px-4 py-20 flex flex-col gap-8">
                <FilterDropdown filtersData={filtersData} onFilterChange={handleFilterChange} />

                {loading ? (
                    <div className="flex justify-center items-center h-[300px]">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-orange-500" />
                        <p className="text-gray-500 font-medium ml-4">Chargement des auteurs...</p>
                    </div>
                ) : (
                    <>
                        {filteredAuthors.length === 0 ? (
                            <div className="bg-white p-12 rounded-2xl text-center shadow-sm">
                                <p className="text-xl text-gray-400">😔 Aucun auteur trouvé.</p>
                            </div>
                        ) : (
                            <>
                             
                                {/* Grille */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                    {currentAuthors.map((author: Author) => (
                                        <Link 
                                            href={`/author/${author.id}`} 
                                            key={author.id} 
                                            className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
                                        >
                                            <div className="aspect-[3/4] relative">
                                                <Image 
                                                    src={`https://backend.fenix-book.com/images/authors/${author.imageauthor}`} 
                                                    alt={author.name}
                                                    fill
                                                    unoptimized={true}
                                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                />
                                            </div>
                                            <div className="p-5 flex flex-col gap-2">
                                                <h3 className="font-bold text-gray-900 truncate">{author.name}</h3>
                                                <span className="text-orange-500 text-xs font-bold uppercase tracking-wider group-hover:text-orange-600 transition-colors">
                                                    Découvrir le profil →
                                                </span>
                                            </div>
                                        </Link>
                                    ))}
                                </div>



{/*                                
                                {totalPages > 1 && (
                                    <div className="flex w-full justify-center mt-10">
                                        <div className="grid md:grid-cols-10 grid-cols-5 gap-3 justify-center">
                                            {Array.from({ length: totalPages }, (_, index) => (
                                                <button
                                                    key={index + 1}
                                                    onClick={() => handlePageChange(index + 1)}
                                                    className={`px-4 py-2 border rounded-md transition-colors ${
                                                        currentPage === index + 1 
                                                            ? 'bg-orange-500 text-white shadow-md' 
                                                            : 'bg-white text-gray-700 hover:bg-gray-100'
                                                    }`}
                                                >
                                                    {index + 1}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )} */}





                            </>
                        )}
                    </>
                )}
            </div>
            <Newsletter />
        </div>
    );
};

export default AllAuthor;