'use client';

import React, { useEffect, useState, useCallback, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

// --- Imports Redux et Types ---
import { useDispatch, useSelector } from "react-redux";
import { fetchAuthorDetails } from "@/src/store/features/author/authorSlice";
import { RootState, AppDispatch } from "@/src/store/store";

// --- Imports de Composants Locaux ---
import MainLayout from "../../components/partials/mainlayout";
import Newsletter from "../../components/newsletter";
import WishesComponent from "../../components/WishesComponent";
import { API_URLE } from "../../components/Url";

const BASE_URL = "https://backend.fenix-book.com";

// --- Interfaces ---
interface Book {
    id: number;
    title: string;
    description: string;
    image: string;
    status: string;
    category: string;
    language: string;
    niveau: string;
    pub_date: string;
    price_n: string;
    price_p: string;
    isbn: string;
}

interface AuthorEvent {
    id: number;
    name: string;
    description: string;
    eventdate: string;
    enddate: string;
    type: string;
    frome: string;
    image: string | null;
    user_id: string;
    author_id: string;
}

interface AuthorState {
    id: number;
    name: string;
    gender: string;
    country: string;
    imageauthor: string | null;
    description: string;
    date_nais: string | null;
    email: string | null;
    created_at: string;
    updated_at: string;
    books: Book[];
    events: AuthorEvent[];
}

// --- Fonctions Utilitaires ---
const truncateDescription = (description: string | undefined, maxLength: number): string => {
    if (!description) return "";
    return description.length > maxLength ? `${description.slice(0, maxLength)}...` : description;
};

const formatDate = (dateString: string | null) => {
    if (!dateString) return "Non disponible";
    try {
        const options: Intl.DateTimeFormatOptions = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        return new Date(dateString).toLocaleDateString('fr-FR', options);
    } catch (e) {
        return dateString;
    }
};

const formatPrice = (price: string, isXAF: boolean = true) => {
    // Taux de conversion approximatif : 1 USD = 600 XAF
    const CONVERSION_RATE = 600;
    const priceInUSD = isXAF ? parseInt(price) / CONVERSION_RATE : parseInt(price);
    
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2
    }).format(priceInUSD);
};

export default function AuthorDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();

    // 1. Extraction et conversion de l'ID
    const authorIdString = params?.authorId;
    const authorId = authorIdString ? parseInt(authorIdString as string, 10) : null;

    // 2. Récupération du store avec cast explicite
    const { selectedAuthor, loading, error } = useSelector(
        (state: RootState) => state.authors
    );
    
    const author = selectedAuthor as unknown as AuthorState | null;

    // 3. Logique de Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;

    const books = useMemo(() => author?.books || [], [author]);
    const events = useMemo(() => author?.events || [], [author]);
    const totalPages = Math.ceil(books.length / itemsPerPage);

    const currentBooks = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return books.slice(startIndex, startIndex + itemsPerPage);
    }, [books, currentPage]);

    const handlePageChange = useCallback((pageNumber: number) => {
        if (pageNumber >= 1 && pageNumber <= totalPages) {
            setCurrentPage(pageNumber);
            document.getElementById('bibliography-section')?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [totalPages]);

    // 4. Effet de chargement
    useEffect(() => {
        window.scrollTo(0, 0);
        if (authorId && !isNaN(authorId)) {
            dispatch(fetchAuthorDetails(authorId));
        }
    }, [authorId, dispatch]);

    // 5. États de chargement et d'erreur
    if (loading && !author) {
        return (
            <div className="flex justify-center items-center h-screen">
                <p className="text-xl animate-pulse">Chargement des détails de l'auteur...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center p-10">
                <p className="text-red-600 mb-4">Erreur : {error}</p>
                <button onClick={() => window.location.reload()} className="bg-orange-500 text-white px-4 py-2 rounded">Réessayer</button>
            </div>
        );
    }

    if (!author) {
        return <p className="text-center p-10">Aucun auteur trouvé.</p>;
    }

    // JSON-LD pour le SEO
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: author.name,
        image: author.imageauthor ? `${BASE_URL}/images/authors/${author.imageauthor}` : undefined,
        description: author.description,
        url: `https://votrelibrairie.com/authors/${authorId}`,
        jobTitle: 'Auteur',
        gender: author.gender,
        birthDate: author.date_nais,
        email: author.email,
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            <div className="bg-white">
                <MainLayout>
                    {/* Header Section */}
                    <div className="w-full h-[300px] pt-40 bg-gradient-to-r from-orange-50 to-yellow-50">
                        <div className="container h-full flex items-center">
                            <div>
                                <h1 className="md:text-5xl text-3xl font-extrabold text-[#333] mb-2">
                                    {author.name}
                                </h1>
                                <p className="text-gray-600 text-lg">
                                    {author.gender} • {author.country}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Bio Section */}
                    <div className="w-full bg-white shadow-inner">
                        <div className="container py-14 flex flex-col lg:flex-row gap-10">
                            <div className="lg:w-[40%] w-full relative h-[450px]">
                                {author.imageauthor ? (
                                    <Image
                                        src={`${BASE_URL}/images/authors/${author.imageauthor}`}
                                        alt={author.name}
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 40vw"
                                        className="object-cover rounded-xl shadow-2xl"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gray-200 rounded-xl flex items-center justify-center text-gray-500">
                                        Aucune image
                                    </div>
                                )}
                            </div>

                            <div className="lg:w-[60%] w-full flex flex-col gap-6 pt-4">
                                <div>
                                    <h2 className="font-extrabold text-4xl text-gray-800 border-b pb-3 mb-4">
                                        {author.name}
                                    </h2>
                                    
                                    {/* Informations détaillées */}
                                    <div className="grid md:grid-cols-2 grid-cols-1 gap-4 bg-gray-50 p-6 rounded-lg">
                                        <div className="flex flex-col">
                                            <span className="text-sm text-gray-500 font-semibold">Genre</span>
                                            <span className="text-gray-800 font-medium">{author.gender}</span>
                                        </div>
                                        
                                        <div className="flex flex-col">
                                            <span className="text-sm text-gray-500 font-semibold">Pays</span>
                                            <span className="text-gray-800 font-medium">{author.country}</span>
                                        </div>
                                        
                                        {author.date_nais && (
                                            <div className="flex flex-col">
                                                <span className="text-sm text-gray-500 font-semibold">Date de naissance</span>
                                                <span className="text-gray-800 font-medium">{formatDate(author.date_nais)}</span>
                                            </div>
                                        )}
                                        
                                        {author.email && (
                                            <div className="flex flex-col">
                                                <span className="text-sm text-gray-500 font-semibold">Email</span>
                                                <a href={`mailto:${author.email}`} className="text-orange-600 font-medium hover:underline">
                                                    {author.email}
                                                </a>
                                            </div>
                                        )}
                                        
                                        <div className="flex flex-col">
                                            <span className="text-sm text-gray-500 font-semibold">Nombre d'ouvrages</span>
                                            <span className="text-gray-800 font-medium">{books.length}</span>
                                        </div>
                                        
                                        <div className="flex flex-col">
                                            <span className="text-sm text-gray-500 font-semibold">Membre depuis</span>
                                            <span className="text-gray-800 font-medium">{formatDate(author.created_at)}</span>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-bold text-2xl text-gray-800 mb-3">Biographie</h3>
                                    <p className="leading-relaxed text-gray-700 whitespace-pre-line">
                                        {author.description || "Aucune biographie disponible."}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bibliography Section avec TOUTES les infos des livres */}
                    <div id="bibliography-section" className='w-full bg-[#fcfcfc] py-20'>
                        <div className='container'>
                            <h2 className='text-4xl font-bold mb-10 text-center text-gray-800'>
                                 📚 Ouvrages de {author.name} ({books.length})
                            </h2>

                            {books.length > 0 ? (
                                <>
                                    <div className='grid xl:grid-cols-3 lg:grid-cols-2 md:grid-cols-2 grid-cols-1 gap-6'>
                                        {currentBooks.map((book) => (
                                            <div key={book.id} className="border border-gray-300 shadow-md flex flex-col bg-white rounded-lg overflow-hidden hover:shadow-xl transition-shadow">
                                                <div className="h-[400px] w-full relative">
                                                    <img 
                                                        src={`${API_URLE}/images/books/${book.image}`}
                                                        alt={book.title} 
                                                        className='w-full h-full object-cover object-center' 
                                                    />
                                                    <div className="absolute top-4 left-4 bg-[#F2D873] px-3 py-1 rounded-full text-[11px] font-bold uppercase shadow-md">
                                                        {book.status}
                                                    </div>
                                                </div>
                                                
                                                <div className="w-full flex flex-col p-5 gap-3">
                                                    <h3 className="font-bold text-[18px] line-clamp-2 text-gray-800">
                                                        {book.title}
                                                    </h3>
                                                    
                                                    <p className="text-sm text-gray-600 line-clamp-3">
                                                        {book.description}
                                                    </p>
                                                    
                                                    {/* Informations détaillées du livre */}
                                                    <div className="flex flex-col gap-2 text-xs text-gray-600 border-t pt-3">
                                                        <div className="flex justify-between">
                                                            <span className="font-semibold">Catégorie:</span>
                                                            <span className="text-orange-600">{book.category}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="font-semibold">Langue:</span>
                                                            <span>{book.language}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="font-semibold">Niveau:</span>
                                                            <span>{book.niveau}</span>
                                                        </div>
                                                        {book.isbn && (
                                                            <div className="flex justify-between">
                                                                <span className="font-semibold">ISBN:</span>
                                                                <span className="font-mono">{book.isbn}</span>
                                                            </div>
                                                        )}
                                                        <div className="flex justify-between">
                                                            <span className="font-semibold">Date de publication:</span>
                                                            <span>{formatDate(book.pub_date)}</span>
                                                        </div>
                                                    </div>
                                                    
                                                    {/* Prix */}
                                                    <div className="flex justify-between items-center border-t pt-3 mt-2">
                                                        <div className="flex flex-col">
                                                            <span className="text-xs text-gray-500">Prix numérique</span>
                                                            <span className="font-bold text-orange-600">{formatPrice(book.price_n)}</span>
                                                        </div>
                                                        <div className="flex flex-col text-right">
                                                            <span className="text-xs text-gray-500">Prix papier</span>
                                                            <span className="font-bold text-gray-800">{formatPrice(book.price_p)}</span>
                                                        </div>
                                                    </div>
                                                    
                                                    <Link 
                                                        href={`/book/${book.id}`} 
                                                        className="mt-3 w-full bg-orange-500 text-white text-center py-3 rounded-lg font-bold hover:bg-orange-600 transition-colors"
                                                    >
                                                        Voir les détails →
                                                    </Link>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Pagination */}
                                    {totalPages > 1 && (
                                        <div className='flex w-full justify-center mt-10 space-x-3'>
                                            <button
                                                onClick={() => handlePageChange(currentPage - 1)}
                                                disabled={currentPage === 1}
                                                className={`px-4 py-2 text-sm font-semibold rounded-full transition-all ${
                                                    currentPage === 1
                                                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                                }`}
                                            >
                                                ← Précédent
                                            </button>
                                            
                                            {Array.from({ length: totalPages }, (_, i) => (
                                                <button
                                                    key={i + 1}
                                                    onClick={() => handlePageChange(i + 1)}
                                                    className={`px-4 py-2 text-sm font-semibold rounded-full transition-all ${
                                                        currentPage === i + 1
                                                            ? 'bg-orange-500 text-white shadow-lg scale-110'
                                                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                                    }`}
                                                >
                                                    {i + 1}
                                                </button>
                                            ))}
                                            
                                            <button
                                                onClick={() => handlePageChange(currentPage + 1)}
                                                disabled={currentPage === totalPages}
                                                className={`px-4 py-2 text-sm font-semibold rounded-full transition-all ${
                                                    currentPage === totalPages
                                                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                                }`}
                                            >
                                                Suivant →
                                            </button>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <p className="text-center text-gray-500">Cet auteur n'a pas encore d'ouvrages.</p>
                            )}
                        </div>
                    </div>

                    {/* Events Section */}
                    {events.length > 0 && (
                        <div className='w-full bg-white py-20'>
                            <div className='container'>
                                <h2 className='text-4xl font-bold mb-10 text-center text-gray-800'>
                                    📅 Événements ({events.length})
                                </h2>
                                <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6'>
                                    {events.map((event) => (
                                        <div key={event.id} className='p-6 border border-gray-200 rounded-lg shadow-md hover:border-orange-400 transition-all bg-white'>
                                            <div className='px-3 py-1 bg-yellow-400 text-xs font-bold rounded-full mb-3 inline-block'>
                                                {formatDate(event.eventdate)}
                                            </div>
                                            <span className="text-xs text-gray-500 block mb-2">{event.type}</span>
                                            <h3 className="text-xl font-bold mb-2">{event.name}</h3>
                                            <p className='text-sm text-gray-600 mb-4'>
                                                {truncateDescription(event.description, 120)}
                                            </p>
                                            {event.frome && (
                                                <p className="text-xs text-gray-500 mb-3">📍 {event.frome}</p>
                                            )}
                                            <Link href="#" className="text-orange-600 text-sm font-bold hover:underline">
                                                Voir les détails ›
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    <WishesComponent
                        title='Souhaiterais-tu devenir aussi auteur chez nous ?'
                        textbuton='OUI JE VEUX DEVENIR AUTEUR'
                        handleFunction={() => router.push("/manuscrit")}
                    />

                    <Newsletter />
                </MainLayout>
            </div>
        </>
    );
}