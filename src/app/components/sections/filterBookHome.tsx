"use client"

import { Book, fetchBookDetails, fetchBooks } from "@/src/store/features/book/bookSlice";
import BookComponent from "../bookComponenet"
import CustomButton from "../button"
import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/src/store/store";
import { fetchAuthors } from "@/src/store/features/author/authorSlice";
import { X, Search } from 'lucide-react'; 
import SearchableSelect from "./SearchableSelect";

// Interface pour les options de filtre
interface FilterOption {
    value: string;
    label: string;
}

const FilterBookHome: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { books, loading, error } = useSelector((state: RootState) => state.books)
    const { authors } = useSelector((state: RootState) => state.authors);

    // --- États pour les Filtres ---
    const [searchText, setSearchText] = useState('');
    const [selectedAuthor, setSelectedAuthor] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('');

    // --- États et Logique pour la Pagination ---
    const [currentPage, setCurrentPage] = useState(1);
    const currentbookPerPage = 6;

    // --- Data Preparation pour les Selects ---

    const getUniqueOptions = (data: any[], key: string): FilterOption[] => {
        // Ajout d'une sécurité au cas où data est undefined
        if (!data) return [];
        const uniqueValues = Array.from(new Set(data.map(item => item[key] as string).filter(Boolean)));
        return uniqueValues
            .sort((a, b) => a.localeCompare(b))
            .map(value => ({ value: String(value), label: String(value) }));
    };

    const categoryOptions = useMemo(() => getUniqueOptions(books, 'category'), [books]);
    const statusOptions = useMemo(() => getUniqueOptions(books, 'status'), [books]);
    
    // ✅ CORRECTION ICI : Conversion de author.id en String
  const authorOptions = useMemo(
    () =>
        (Array.isArray(authors) ? authors : [])
            .map(author => ({
                value: String(author.id),
                label: author.name
            }))
            .sort((a, b) => a.label.localeCompare(b.label)),
    [authors]
);

    // --- Logique de Filtrage ---

    const filteredBooks = useMemo(() => {
        let result = [...books]; // Copie pour éviter de muter l'état original

        if (searchText) {
            const searchLower = searchText.toLowerCase();
            result = result.filter(book =>
                book.title?.toLowerCase().includes(searchLower)
            );
        }

        if (selectedAuthor) {
            // Comparaison en string ou conversion en number
            result = result.filter(book => String(book.author_id) === selectedAuthor);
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

    const indexOfLastBook = currentPage * currentbookPerPage;
    const indexOfFirstBook = indexOfLastBook - currentbookPerPage;
    const currentbook = filteredBooks.slice(indexOfFirstBook, indexOfLastBook);
    const totalPages = Math.ceil(filteredBooks.length / currentbookPerPage);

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

    if (error) return <div className="p-10 text-center text-red-500 font-bold">Erreur: {error}</div>;

    return (
        <div className="w-full h-auto flex items-center justify-center">
            <div className="w-full h-auto container flex flex-col items-center justify-center">

                <div className="lg:w-[954px] w-full lg:h-auto bg-white border border-gray-200 shadow-xl rounded-[10px] py-6 px-10 flex flex-col gap-6 transform lg:-translate-y-[100px] -translate-y-[50px]">

                    <div className="relative w-full">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            className="w-full h-[56px] rounded-[8px] outline-none pl-12 pr-12 text-gray-700 border border-gray-300 focus:ring-2 focus:ring-blue-500 transition duration-150 shadow-inner"
                            placeholder="Recherche un titre de livre..."
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                        />
                        {searchText && (
                            <button 
                                onClick={() => setSearchText('')}
                                className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 text-gray-500 hover:text-gray-700 transition"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        )}
                    </div>

                    <div className="w-full grid md:grid-cols-3 gap-6">
                        <SearchableSelect
                            label="Filtre Auteur"
                            placeholder="Tous les auteurs"
                            options={authorOptions}
                            value={selectedAuthor}
                            onChange={setSelectedAuthor}
                        />

                        <SearchableSelect
                            label="Filtre Catégorie"
                            placeholder="Toutes les catégories"
                            options={categoryOptions}
                            value={selectedCategory}
                            onChange={setSelectedCategory}
                        />

                        <SearchableSelect
                            label="Filtre Statut"
                            placeholder="Tous les statuts"
                            options={statusOptions}
                            value={selectedStatus}
                            onChange={setSelectedStatus}
                        />
                    </div>
                    
                </div>

                {loading && filteredBooks.length === 0 ? (
                    <div className="flex flex-col gap-5 justify-center items-center h-[200px]">
                        <div className="animate-spin rounded-full h-10 w-10 border-b-4 border-blue-600" />
                        <p>Chargement des livres ...</p>
                    </div>
                ) : (
                    <>
                        {filteredBooks.length === 0 ? (
                            <div className="text-center py-10">
                                <p className="text-xl text-gray-600">Aucun livre trouvé correspondant aux filtres.</p>
                                <button
                                    onClick={resetFilters}
                                    className="mt-4 text-blue-600 hover:text-blue-800 underline font-semibold"
                                >
                                    Effacer tous les filtres
                                </button>
                            </div>
                        ) : (
                            <>
                                <div className="w-full grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 pb-20 gap-10">
                                    {currentbook.map(book => (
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
                                    <div className="flex justify-center mt-10 mb-10 space-x-2">
                                        <button
                                            onClick={() => paginate(currentPage - 1)}
                                            disabled={currentPage === 1}
                                            className={`px-4 py-2 border rounded-md transition duration-150 font-medium ${currentPage === 1 ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
                                        >
                                            Précédent
                                        </button>

                                        {pageNumbers.map(number => (
                                            <button
                                                key={number}
                                                onClick={() => paginate(number)}
                                                className={`px-4 py-2 border rounded-md transition duration-150 font-medium ${currentPage === number ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
                                            >
                                                {number}
                                            </button>
                                        ))}

                                        <button
                                            onClick={() => paginate(currentPage + 1)}
                                            disabled={currentPage === totalPages}
                                            className={`px-4 py-2 border rounded-md transition duration-150 font-medium ${currentPage === totalPages ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
                                        >
                                            Suivant
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </>
                )}

                {/* <CustomButton
                    backgroundColor="bg_gray"
                    borderColor="border-[#357E96]"
                    textColor="text-white"
                    buttonText='Découvrez nos livres'
                /> */}

            </div>
        </div>
    )
}

export default FilterBookHome