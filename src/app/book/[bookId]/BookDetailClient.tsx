'use client';

import { fetchBookDetails, fetchBooks } from '@/src/store/features/book/bookSlice';
import { AppDispatch, RootState } from '@/src/store/store';
import React, { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import MainLayout from '../../components/partials/mainlayout';
import Newsletter from '../../components/newsletter';
import { getImageUrl } from '../../components/Url';
import { User, Globe, Calendar, MessageCircle } from 'lucide-react';

interface BookDetailClientProps {
    bookIdString: string;
}

const BookDetailClient: React.FC<BookDetailClientProps> = ({ bookIdString }) => {
    const dispatch = useDispatch<AppDispatch>();
    const router = useRouter();
    const { selectedBook, books: allBooks, loading, error } = useSelector((state: RootState) => state.books);
    
    const [selectedFormat, setSelectedFormat] = useState<'physical' | 'digital'>('physical');
    const [activeTab, setActiveTab] = useState<'description' | 'details'>('description');
    const [relatedTab, setRelatedTab] = useState<'author' | 'collection'>('author');

    useEffect(() => {
        console.log("mon id", bookIdString);
        
        if (bookIdString) {
            const bookId = Number(bookIdString);
            if (!isNaN(bookId)) {
                dispatch(fetchBookDetails(bookId));
            }
        }
        dispatch(fetchBooks());
    }, [bookIdString, dispatch]);

    const book = selectedBook;
    const authorName = book?.authors?.[0]?.name || "Auteur inconnu";
    const authorId = book?.authors?.[0]?.id;

    const sameAuthorBooks = useMemo(() => {
        if (!book || !allBooks || allBooks.length === 0 || !authorId) return [];
        
        return allBooks.filter(b => {
            if (b.id === book.id) return false;
            return b.authors?.some(author => author.id === authorId);
        }).slice(0, 5);
    }, [book, allBooks, authorId]);

    const sameCategoryBooks = useMemo(() => {
        if (!book || !allBooks || allBooks.length === 0) return [];
        
        return allBooks.filter(b => {
            if (b.id === book.id) return false;
            return b.category === book.category;
        }).slice(0, 5);
    }, [book, allBooks]);

    const pricePhysical = book?.price_p ? parseFloat(book.price_p) : 0;
    const priceDigital = book?.price_n ? parseFloat(book.price_n) : 0;

    const handleWhatsAppOrder = () => {
        if (!selectedFormat) {
            alert('Veuillez sélectionner un format avant de continuer.');
            return;
        }
        const format = selectedFormat === 'physical' ? 'Physique' : 'Numérique';
        const price = selectedFormat === 'physical' ? pricePhysical : priceDigital;
        const message = encodeURIComponent(
            `Bonjour, je souhaite commander le livre:\n\n📚 *${book?.title}*\n✍️ Auteur: ${authorName}\n📦 Format: ${format}\n💰 Prix: ${price} FCFA`
        );
        const phoneNumber = '19176096750';
        window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
    };

    const truncateText = (text: string, maxLength: number): string => {
        if (!text) return '';
        return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
    };

    if (loading) {
        return (
            <div className='w-full h-auto bg_orange'>
                <MainLayout>
                    <div className="flex flex-col gap-5 justify-center items-center h-screen">
                        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-orange-600" />
                        <p className="text-xl font-semibold text-gray-700">Chargement du livre...</p>
                    </div>
                </MainLayout>
            </div>
        );
    }

    if (error) {
        return (
            <div className='w-full h-auto bg_orange'>
                <MainLayout>
                    <div className="flex flex-col gap-5 justify-center items-center h-screen">
                        <p className="text-xl text-center text-red-600">Erreur : {error}</p>
                        <button 
                            onClick={() => router.push('/livre')}
                            className="px-6 py-3 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 transition"
                        >
                            Retour au catalogue
                        </button>
                    </div>
                </MainLayout>
            </div>
        );
    }

    if (!selectedBook || !book) {
        return (
            <div className='w-full h-auto bg_orange'>
                <MainLayout>
                    <div className="flex flex-col gap-5 justify-center items-center h-screen">
                        <p className="text-xl text-center text-gray-700">Livre non trouvé.</p>
                        <button 
                            onClick={() => router.push('/livre')}
                            className="px-6 py-3 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 transition"
                        >
                            Retour au catalogue
                        </button>
                    </div>
                </MainLayout>
            </div>
        );
    }

    return (
        <div className='w-full h-auto bg_orange'>
            <MainLayout>
                <div className='w-full h-auto mt-28'>
                    <div className='w-full h-auto bg-yellow-100 rounded-lg shadow-xl mb-12'>
                        <div className='container mx-auto py-14 px-6 md:px-10 flex flex-col md:flex-row space-y-10 md:space-y-0 md:space-x-12'>
                            
                            <div className='w-full md:w-[40%] aspect-[3/4] relative shadow-2xl rounded-lg overflow-hidden'>
                                <Image
                                    src={getImageUrl('books', book.image)}
                                    alt={`Couverture du livre ${book.title}`}
                                    priority
                                    fill
                                    unoptimized
                                    sizes="(max-width: 768px) 100vw, 40vw"
                                    className="object-cover"
                                    onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.src = '/placeholder-book.jpg';
                                    }}
                                />
                            </div>

                            <div className='w-full md:w-[60%]'>
                                <div className="bg-red-500 w-fit rounded-full text-[11px] px-3 py-1 text-white font-semibold mb-2">
                                    {book.status || 'NOUVEAU'}
                                </div>

                                <h1 className='text-3xl md:text-4xl lg:text-5xl font-bold mt-3 leading-tight text-gray-900'>
                                    {book.title}
                                </h1>
                                
                                <div className='flex flex-wrap items-center mt-6 text-sm text-gray-700 gap-4 md:gap-6'>
                                    <div className='flex items-center space-x-2'>
                                        <User size={16} className="text-orange-600" />
                                        <span className='font-bold'>{authorName}</span>
                                    </div>
                                    <div className='flex items-center space-x-2 border-l pl-4 md:pl-6 border-gray-400'>
                                        <Globe size={16} className="text-orange-600" />
                                        <span>{book.language || 'Français'}</span>
                                    </div>
                                    {book.pub_date && (
                                        <div className='flex items-center space-x-2 border-l pl-4 md:pl-6 border-gray-400'>
                                            <Calendar size={16} className="text-orange-600" />
                                            <span>{book.pub_date}</span>
                                        </div>
                                    )}
                                </div>

                                <div className='mt-10'>
                                    <p className='text-sm font-bold mb-3'>Commander selon votre choix de format</p>
                                    <div className='flex flex-col sm:flex-row gap-4'>
                                        <label 
                                            className={`flex-1 flex items-center justify-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                                                selectedFormat === 'physical' 
                                                    ? 'border-orange-500 bg-white shadow-md' 
                                                    : 'border-gray-300 bg-gray-50 hover:border-gray-400'
                                            }`}
                                        >
                                            <input 
                                                type="radio" 
                                                checked={selectedFormat === 'physical'} 
                                                onChange={() => setSelectedFormat('physical')} 
                                                className="hidden" 
                                            />
                                            <div className="text-center">
                                                <p className="font-semibold text-gray-900">📦 Physique</p>
                                                <p className="text-2xl font-bold text-orange-600 mt-1">
                                                    {pricePhysical.toLocaleString('fr-FR')} $
                                                </p>
                                            </div>
                                        </label>

                                        <label 
                                            className={`flex-1 flex items-center justify-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                                                selectedFormat === 'digital' 
                                                    ? 'border-orange-500 bg-white shadow-md' 
                                                    : 'border-gray-300 bg-gray-50 hover:border-gray-400'
                                            }`}
                                        >
                                            <input 
                                                type="radio" 
                                                checked={selectedFormat === 'digital'} 
                                                onChange={() => setSelectedFormat('digital')} 
                                                className="hidden" 
                                            />
                                            <div className="text-center">
                                                <p className="font-semibold text-gray-900">💻 Numérique</p>
                                                <p className="text-2xl font-bold text-orange-600 mt-1">
                                                    {priceDigital.toLocaleString('fr-FR')} $
                                                </p>
                                            </div>
                                        </label>
                                    </div>
                                </div>

                                <div className='mt-8 flex flex-col gap-4'>
                                    <button 
                                        onClick={handleWhatsAppOrder}
                                        className='flex items-center justify-center px-6 py-4 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-lg font-bold transition-all shadow-md hover:shadow-lg active:scale-95'
                                    >
                                        <MessageCircle size={20} className="mr-2" />
                                        Commander via WhatsApp
                                    </button>

                                    <button 
                                        onClick={handleWhatsAppOrder}
                                        className='flex items-center justify-center px-6 py-4 bg-gray-700 hover:bg-gray-800 text-white rounded-lg font-bold transition-all shadow-md hover:shadow-lg active:scale-95'
                                    >
                                        Acheter maintenant
                                    </button>

                                    <p className="text-xs text-gray-600 text-center">
                                        {selectedFormat === 'physical' 
                                            ? '📦 Livraison disponible sur Yaoundé et environs' 
                                            : '⚡ Livraison instantanée par email après paiement'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='container mx-auto px-6 md:px-10 mb-12'>
                        <div className='border-b border-gray-300 flex gap-6 mb-6'>
                            <button
                                onClick={() => setActiveTab('description')}
                                className={`pb-3 font-semibold transition-colors ${
                                    activeTab === 'description'
                                        ? 'border-b-2 border-yellow-500 text-gray-900'
                                        : 'text-gray-500 hover:text-gray-700'
                                }`}
                            >
                                Description
                            </button>
                            <button
                                onClick={() => setActiveTab('details')}
                                className={`pb-3 font-semibold transition-colors ${
                                    activeTab === 'details'
                                        ? 'border-b-2 border-yellow-500 text-gray-900'
                                        : 'text-gray-500 hover:text-gray-700'
                                }`}
                            >
                                Détails
                            </button>
                        </div>

                        <div className='py-6'>
                            {activeTab === 'description' ? (
                                <p className='text-gray-700 leading-relaxed whitespace-pre-line'>
                                    {book.description}
                                </p>
                            ) : (
                                <div className='space-y-3 text-gray-700'>
                                    {book.isbn && <p><strong>ISBN:</strong> {book.isbn}</p>}
                                    <p><strong>Catégorie:</strong> {book.category}</p>
                                    <p><strong>Niveau:</strong> {book.niveau}</p>
                                    <p><strong>Date de publication:</strong> {book.pub_date}</p>
                                    <p><strong>Langue:</strong> {book.language}</p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className='container mx-auto px-6 md:px-10 mb-12'>
                        <h2 className='text-3xl font-bold text-center mb-8'>D'autres livres</h2>
                        
                        <div className='border-b border-gray-300 flex gap-6 mb-6'>
                            <button
                                onClick={() => setRelatedTab('author')}
                                className={`pb-3 font-semibold transition-colors ${
                                    relatedTab === 'author'
                                        ? 'border-b-2 border-yellow-500 text-gray-900'
                                        : 'text-gray-500 hover:text-gray-700'
                                }`}
                            >
                                Du même auteur
                            </button>
                            <button
                                onClick={() => setRelatedTab('collection')}
                                className={`pb-3 font-semibold transition-colors ${
                                    relatedTab === 'collection'
                                        ? 'border-b-2 border-yellow-500 text-gray-900'
                                        : 'text-gray-500 hover:text-gray-700'
                                }`}
                            >
                                De la même catégorie
                            </button>
                        </div>

                        {(relatedTab === 'author' ? sameAuthorBooks : sameCategoryBooks).length > 0 ? (
                            <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6'>
                                {(relatedTab === 'author' ? sameAuthorBooks : sameCategoryBooks).map((item) => (
                                    <Link 
                                        key={item.id} 
                                        href={`/book/${item.id}`}
                                        className='group cursor-pointer'
                                    >
                                        <div className='space-y-3'>
                                            <div className="bg-yellow-400 w-fit rounded-full text-[11px] px-3 py-1 font-semibold">
                                                {item.status}
                                            </div>
                                            <div className='aspect-[3/4] relative overflow-hidden rounded-lg shadow-md group-hover:shadow-xl transition-shadow'>
                                                <Image
                                                    src={getImageUrl('books', item.image)}
                                                    alt={item.title}
                                                    fill
                                                    unoptimized
                                                    className='object-cover group-hover:scale-105 transition-transform duration-300'
                                                    onError={(e) => {
                                                        const target = e.target as HTMLImageElement;
                                                        target.src = '/placeholder-book.jpg';
                                                    }}
                                                />
                                            </div>
                                            <p className='font-bold text-sm line-clamp-2'>
                                                {item.title}
                                            </p>
                                            <p className='text-xs text-gray-600 line-clamp-2'>
                                                {truncateText(item.description, 50)}
                                            </p>
                                            <span className='text-xs text-orange-600 font-bold group-hover:underline'>
                                                Voir plus
                                            </span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <p className='text-center text-gray-500 py-8'>
                                Aucun livre similaire trouvé.
                            </p>
                        )}
                    </div>

                    <Newsletter />
                </div>
            </MainLayout>
        </div>
    );
};

export default BookDetailClient;