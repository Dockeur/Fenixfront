'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useRouter } from "next/navigation";
import Image from 'next/image';
import Link from 'next/link';

// --- Imports Redux ---
import { useDispatch, useSelector } from 'react-redux';
import { fetchBookDetails, fetchBooks } from '@/src/store/features/book/bookSlice';
import { AppDispatch, RootState } from '@/src/store/store';

// --- Imports Composants & Icônes ---
import MainLayout from "../../components/partials/mainlayout";
import Newsletter from "../../components/newsletter";
import { User, Globe, Calendar, MessageCircle, ArrowRight, BookOpen, Info } from 'lucide-react';
import { API_URLE } from "../../components/Url";

const BASE_URL = "https://backend.fenix-book.com";

export default function BookDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();

    // 1. Récupération des données du Store
    const { selectedBook, books: allBooks, loading, error } = useSelector((state: RootState) => state.books);
    
    // 2. États locaux pour l'interface
    const [selectedFormat, setSelectedFormat] = useState<'physical' | 'digital'>('physical');
    const [activeTab, setActiveTab] = useState<'description' | 'details'>('description');
    const [relatedTab, setRelatedTab] = useState<'author' | 'category'>('author');

    const bookId = params?.bookId ? Number(params.bookId) : null;

    useEffect(() => {
        window.scrollTo(0, 0);
        if (bookId && !isNaN(bookId)) {
            dispatch(fetchBookDetails(bookId));
            dispatch(fetchBooks());
        }
    }, [bookId, dispatch]);

    // 3. Logique de filtrage pour les recommandations
    const authorData = selectedBook?.authors?.[0];
    const authorName = authorData?.name || "Auteur inconnu";

    const sameAuthorBooks = useMemo(() => {
        if (!selectedBook || !allBooks || !authorData) return [];
        return allBooks.filter(b => 
            b.id !== selectedBook.id && 
            b.authors?.some(a => a.id === authorData.id)
        ).slice(0, 5);
    }, [selectedBook, allBooks, authorData]);

    const sameCategoryBooks = useMemo(() => {
        if (!selectedBook || !allBooks) return [];
        return allBooks.filter(b => 
            b.id !== selectedBook.id && 
            b.category === selectedBook.category
        ).slice(0, 5);
    }, [selectedBook, allBooks]);

    // 4. Gestion de la commande WhatsApp
    const handleWhatsAppOrder = () => {
        const price = selectedFormat === 'physical' ? selectedBook?.price_p : selectedBook?.price_n;
        const formatLabel = selectedFormat === 'physical' ? 'Physique' : 'Numérique';
        const message = encodeURIComponent(
            `Bonjour, je souhaite commander le livre :\n\n📚 *${selectedBook?.title}*\n✍️ Auteur : ${authorName}\n📦 Format : ${formatLabel}\n💰 Prix : ${price} FCFA`
        );
        window.open(`https://wa.me/237XXXXXXXXX?text=${message}`, '_blank');
    };

    // 5. États de chargement et erreurs
    if (loading && !selectedBook) {
        return (
            <div className="flex justify-center items-center h-screen bg-white">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
            </div>
        );
    }

    if (error || !selectedBook) {
        return (
            <div className="text-center p-20 bg-white">
                <p className="text-red-500 mb-4">{error || "Livre introuvable"}</p>
                <Link href="/books" className="text-orange-500 underline">Retour au catalogue</Link>
            </div>
        );
    }

    return (
        <MainLayout>
            <div className="bg-white min-h-screen pt-28">
                
                {/* --- SECTION HEADER PRODUIT --- */}
                <div className="w-full bg-[#FFFBEB] py-12 border-b">
                    <div className="container flex flex-col lg:flex-row gap-12">
                        
                        {/* Image du livre */}
                        <div className="lg:w-[35%] w-full flex justify-center">
                            <div className="relative w-full max-w-[400px] aspect-[3/4] shadow-2xl rounded-lg overflow-hidden border-4 border-white">
                                <Image
                                    src={`${BASE_URL}/images/books/${selectedBook.image}`}
                                    alt={selectedBook.title}
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>
                        </div>

                        {/* Infos principales */}
                        <div className="lg:w-[65%] w-full flex flex-col justify-center">
                            <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full w-fit mb-4">
                                {selectedBook.status || 'DISPONIBLE'}
                            </span>
                            <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 leading-tight">
                                {selectedBook.title}
                            </h1>
                            
                            <div className="flex flex-wrap items-center gap-6 mb-8 text-gray-600">
                                <div className="flex items-center gap-2">
                                    <User size={18} className="text-orange-500" />
                                    <span className="font-bold">{authorName}</span>
                                </div>
                                <div className="flex items-center gap-2 border-l pl-6 border-gray-300">
                                    <Globe size={18} className="text-orange-500" />
                                    <span>{selectedBook.language || 'Français'}</span>
                                </div>
                                {selectedBook.pub_date && (
                                    <div className="flex items-center gap-2 border-l pl-6 border-gray-300">
                                        <Calendar size={18} className="text-orange-500" />
                                        <span>{selectedBook.pub_date}</span>
                                    </div>
                                )}
                            </div>

                            {/* Sélecteur de Format */}
                            <div className="mb-8">
                                <p className="text-sm font-bold text-gray-800 mb-3 uppercase tracking-wider">Choisir le format :</p>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <button 
                                        onClick={() => setSelectedFormat('physical')}
                                        className={`flex-1 p-4 rounded-xl border-2 transition-all text-left ${selectedFormat === 'physical' ? 'border-orange-500 bg-white shadow-md' : 'border-gray-200 bg-gray-50'}`}
                                    >
                                        <p className="text-xs font-bold text-gray-500 uppercase">Livre Papier</p>
                                        <p className="text-2xl font-black text-gray-900">{selectedBook.price_p} <span className="text-sm">$</span></p>
                                    </button>
                                    <button 
                                        onClick={() => setSelectedFormat('digital')}
                                        className={`flex-1 p-4 rounded-xl border-2 transition-all text-left ${selectedFormat === 'digital' ? 'border-orange-500 bg-white shadow-md' : 'border-gray-200 bg-gray-50'}`}
                                    >
                                        <p className="text-xs font-bold text-gray-500 uppercase">E-book (PDF)</p>
                                        <p className="text-2xl font-black text-gray-900">{selectedBook.price_n} <span className="text-sm">$</span></p>
                                    </button>
                                </div>
                            </div>

                            <button 
                                onClick={handleWhatsAppOrder}
                                className="w-full md:w-fit px-10 py-4 bg-[#25D366] hover:bg-[#1da851] text-white rounded-full font-bold text-lg flex items-center justify-center gap-3 transition-transform active:scale-95 shadow-lg"
                            >
                                <MessageCircle fill="white" />
                                Commander via WhatsApp
                            </button>
                        </div>
                    </div>
                </div>

                {/* --- SECTION DETAILS & TABS --- */}
                <div className="container py-16">
                    <div className="flex gap-8 border-b border-gray-200 mb-8">
                        <button 
                            onClick={() => setActiveTab('description')}
                            className={`pb-4 text-lg font-bold flex items-center gap-2 transition-all ${activeTab === 'description' ? 'border-b-4 border-orange-500 text-gray-900' : 'text-gray-400'}`}
                        >
                            <BookOpen size={20} /> Résumé
                        </button>
                        <button 
                            onClick={() => setActiveTab('details')}
                            className={`pb-4 text-lg font-bold flex items-center gap-2 transition-all ${activeTab === 'details' ? 'border-b-4 border-orange-500 text-gray-900' : 'text-gray-400'}`}
                        >
                            <Info size={20} /> Fiche Technique
                        </button>
                    </div>

                    <div className="min-h-[200px]">
                        {activeTab === 'description' ? (
                            <div className="prose max-w-none text-gray-700 leading-relaxed text-lg whitespace-pre-line">
                                {selectedBook.description || "Aucun résumé disponible pour cet ouvrage."}
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12">
                                {[
                                    { label: "ISBN", value: selectedBook.isbn },
                                    { label: "Catégorie", value: selectedBook.category },
                                    { label: "Niveau", value: selectedBook.niveau },
                                    { label: "Date de Sortie", value: selectedBook.pub_date },
                                    { label: "Langue", value: selectedBook.language },
                                    { label: "Éditeur", value: "Fenix Book" },
                                ].map((item, idx) => (
                                    <div key={idx} className="flex justify-between py-3 border-b border-gray-100">
                                        <span className="font-bold text-gray-500">{item.label}</span>
                                        <span className="text-gray-900">{item.value || "Non spécifié"}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* --- SECTION RECOMMANDATIONS --- */}
                <div className="bg-gray-50 py-20">
                    <div className="container">
                        <h2 className="text-3xl font-black text-center mb-12">Vous aimerez aussi</h2>
                        
                        <div className="flex justify-center gap-4 mb-10">
                            <button 
                                onClick={() => setRelatedTab('author')}
                                className={`px-6 py-2 rounded-full font-bold transition-all ${relatedTab === 'author' ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-600'}`}
                            >
                                Du même auteur
                            </button>
                            <button 
                                onClick={() => setRelatedTab('category')}
                                className={`px-6 py-2 rounded-full font-bold transition-all ${relatedTab === 'category' ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-600'}`}
                            >
                                Même catégorie
                            </button>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                            {(relatedTab === 'author' ? sameAuthorBooks : sameCategoryBooks).map((item) => (
                                <Link key={item.id} href={`/book/${item.id}`} className="group bg-white p-3 rounded-lg shadow-sm hover:shadow-xl transition-all">
                                    <div className="relative aspect-[3/4] mb-3 overflow-hidden rounded">
                                        <Image 
                                            src={`${BASE_URL}/images/books/${item.image}`} 
                                            alt={item.title} 
                                            fill 
                                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                    </div>
                                    <h3 className="font-bold text-sm line-clamp-2 mb-1 group-hover:text-orange-500">{item.title}</h3>
                                    <p className="text-orange-600 font-bold text-xs">{item.price_p} FCFA</p>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                <Newsletter />
            </div>
        </MainLayout>
    );
}