'use client';

import React, { useEffect, useState, useMemo } from 'react';
import axios from 'axios';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import AOS from 'aos';
import 'aos/dist/aos.css';

import InputComponent from '../components/InputComponent';
import { API_URL, API_URLE } from '../components/Url';

// --- Interfaces ---
export interface Option {
    label: string;
    value: string;
}

interface Author {
    id: number;
    name: string;
    gender: string;
    country: string;
    imageauthor: string | null;
    description: string;
    date_nais: string;
    email: string;
}

export interface Book {
    id: number;
    title: string;
    image: string;
    description: string;
    author: Author | Author[];
    price_n: string;
    status: string;
    category: string;
    language: string;
    niveau: string;
    pub_date: string;
}

// --- Constantes ---


const catalogue = [
    { label: 'Catalogue', value: '' },
    { label: 'Développement personnel', value: 'Développement personnel' },
    { label: 'Histoire et culture', value: 'Histoire et culture' },
    { label: 'Science et technologie', value: 'Science et technologie' },
    { label: 'Arts et loisirs', value: 'Arts et loisirs' },
    { label: 'Education et Pédagogie', value: 'Education et Pédagogie' }
];

const etude = [
    { label: "Niveau d'étude", value: "" }, // Corrigé ici
    { label: "Elève", value: "Elève" },
    { label: "Etudiant", value: "Etudiant" },
    { label: "Professionnel", value: "Professionnel" },
    { label: "Chercheur", value: "Chercheur" },
    { label: "Lecteur occasionnel", value: "Lecteur occasionnel" },
    { label: "Lecteur passionné", value: "Lecteur passionné" },
];

// Vérifiez aussi "A paraitre" qui devrait idéalement s'écrire "À paraître" 
// et "espognol" (faute de frappe pour espagnol) dans vos autres constantes :

const dispo = [
    { label: 'Disponibilité', value: '' },
    { label: 'Nouveauté', value: 'Nouveauté' },
    { label: 'À paraître', value: 'A paraitre' }, // Correction orthographe optionnelle
    { label: 'Meilleure vente', value: 'Meilleure vente' },
    { label: 'En promotion', value: 'En promotion' }
];

const Langue = [
    { label: 'Langue', value: '' },
    { label: 'Français', value: 'francais' },
    { label: 'Anglais', value: 'anglais' },
    { label: 'Espagnol', value: 'espagnol' }, // Corrigé "espognol"
    { label: 'Allemand', value: 'allemand' }
];

const Filterbook: React.FC = () => {
    const router = useRouter();
    const [allbooks, setAllBooks] = useState<Book[]>([]);
    const [authorOptions, setAuthorOptions] = useState<Option[]>([]);
    
    const [selectedAuthor, setSelectedAuthor] = useState<string>('');
    const [selectedFormat, setSelectedFormat] = useState<string>('');
    const [selectedDispo, setSelectedDispo] = useState<string>('');
    const [selectedCatalogue, setSelectedCatalogue] = useState<string>('');
    const [selectedLangue, setSelectedLangue] = useState<string>('');
    const [selectedEtude, setSelectedEtude] = useState<string>('');
    const [selectedDate, setSelectedDate] = useState<string>('');
    const [title, setTitle] = useState<string>('');

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;

    useEffect(() => {
        AOS.init({ duration: 1000, easing: 'ease-in-out' });
    }, []);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [booksRes, authorsRes] = await Promise.all([
                    axios.get(`${API_URL}/getbook`),
                    axios.get(`${API_URL}/allauthor`)
                ]);
                setAllBooks(booksRes.data);
                const options = authorsRes.data.map((a: Author) => ({
                    label: a.name,
                    value: a.id.toString()
                }));
                setAuthorOptions(options);
            } catch (error) {
                console.error('Erreur API:', error);
            }
        };
        fetchData();
    }, []);

    const filteredBooks = useMemo(() => {
        return allbooks.filter(book => {
            const normalizedTitle = book.title.toLowerCase();
            const searchTerm = title?.toLowerCase() || "";

            const matchAuthor = !selectedAuthor ? true : (
                Array.isArray(book.author) 
                ? book.author.some(a => a.id.toString() === selectedAuthor)
                : book.author?.id?.toString() === selectedAuthor
            );

            return (
                (searchTerm ? normalizedTitle.includes(searchTerm) : true) &&
                matchAuthor &&
                (selectedFormat ? book.price_n === selectedFormat : true) &&
                (selectedDispo ? book.status === selectedDispo : true) &&
                (selectedCatalogue ? book.category === selectedCatalogue : true) &&
                (selectedLangue ? book.language === selectedLangue : true) &&
                (selectedEtude ? book.niveau === selectedEtude : true) &&
                (selectedDate ? book.pub_date === selectedDate : true)
            );
        });
    }, [allbooks, title, selectedAuthor, selectedFormat, selectedDispo, selectedCatalogue, selectedLangue, selectedEtude, selectedDate]);

    const totalPages = Math.ceil(filteredBooks.length / itemsPerPage);
    const currentNews = filteredBooks.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    const resetFilters = () => {
        setSelectedAuthor('');
        setSelectedFormat('');
        setSelectedDispo('');
        setSelectedCatalogue('');
        setSelectedLangue('');
        setSelectedEtude('');
        setSelectedDate('');
        setTitle('');
        setCurrentPage(1);
    };

    const goToPage = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({ top: 500, behavior: 'smooth' });
    };

    // Génération intelligente des numéros de page
    const getPageNumbers = () => {
        const pages = [];
        const maxVisible = 5;

        if (totalPages <= maxVisible) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            if (currentPage <= 3) {
                for (let i = 1; i <= 4; i++) pages.push(i);
                pages.push('...');
                pages.push(totalPages);
            } else if (currentPage >= totalPages - 2) {
                pages.push(1);
                pages.push('...');
                for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
            } else {
                pages.push(1);
                pages.push('...');
                pages.push(currentPage - 1);
                pages.push(currentPage);
                pages.push(currentPage + 1);
                pages.push('...');
                pages.push(totalPages);
            }
        }

        return pages;
    };

    return (
        <div className='w-full h-full flex flex-col mx-auto'>
            <div className='w-full container flex flex-col mx-auto justify-center'>
                <div className="w-full h-auto bg-red-600 transform xl:-translate-y-28 -translate-y-40 pt-10 pb-20 xl:pb-10 xl:px-20 md:px-10 px-5 flex flex-col gap-6">
                    <form className="w-full flex flex-col gap-6">
                        <div className='relative'>
                            <input 
                                type="text" 
                                value={title}
                                onChange={(e) => { setTitle(e.target.value); setCurrentPage(1); }}
                                className='w-full px-3 h-[58px] rounded-[5px] text-black' 
                                placeholder='Recherche titre, auteur' 
                            />
                        </div>
                        <div className='grid xl:grid-cols-3 md:grid-cols-3 grid-cols-1 gap-3 lg:px-10'>
                            <InputComponent options={authorOptions} first='Auteur' onSelect={opt => setSelectedAuthor(opt?.value || '')} />
                            <InputComponent options={dispo} first='Disponibilité' onSelect={opt => setSelectedDispo(opt?.value || '')} />
                            <InputComponent options={catalogue} first='Catalogue' onSelect={opt => setSelectedCatalogue(opt?.value || '')} />
                            <InputComponent options={Langue} first='Langue' onSelect={opt => setSelectedLangue(opt?.value || '')} />
                            <InputComponent options={etude} first='Niveau' onSelect={opt => setSelectedEtude(opt?.value || '')} />
                        </div>
                        <div className='flex lg:flex-row flex-col gap-8 justify-center'>
                            <button type="button" className='px-[12px] py-[10px] border border-white rounded-[5px] font-bold text-white' onClick={resetFilters}>
                                Réinitialiser
                            </button>
                            <button type="button" className='px-[12px] py-[10px] bg-orange-500 rounded-[5px] font-bold text-white'>
                                Rechercher
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <div className='bg-gray-50 pb-20'>
                <div className='w-full h-auto grid xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-2 grid-cols-1 mx-auto gap-4 py-10 container'>
                    {currentNews.map((item, index) => (
                        <Link href={`/book/${item.id}`} key={item.id} className="h-[684px] border border-gray-300 shadow-md bg-white flex flex-col" data-aos="zoom-in" data-aos-delay={index * 100}>
                            <div className="h-[75%] w-full relative">
                                <Image
                                    src={`${API_URLE}/images/books/${item.image}`}
                                    alt={item.title}
                                    fill
                                    unoptimized
                                    className="object-cover"
                                />
                            </div>
                            <div className="w-full h-[25%] flex flex-col justify-between p-5">
                                <div className="flex flex-col gap-3">
                                    <div className="bg-[#F2D873] rounded-full text-[11px] font-bold flex items-center justify-center px-3 py-1 w-fit">
                                        {item.niveau}
                                    </div>
                                    <p className="font-bold text-[16px] line-clamp-2">{item.title}</p>
                                </div>
                                <div className="flex justify-between items-center">
                                    <Link href={`/book/${item.id}`} className="text-[13px] text-orange-600 font-bold">
                                        Voir plus
                                    </Link>
                                    <span className="h-[42px] w-[42px] bg-orange-500 rounded-full flex items-center justify-center">
                                        <Image src="/assets/iconleft.png" width={17} height={13} alt="icon" />
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {currentNews.length === 0 && (
                    <div className='w-full flex justify-center py-10 text-xl font-bold' data-aos="fade-up">
                        Aucun livre trouvé avec ces critères...
                    </div>
                )}

                {totalPages > 1 && (
                    <div className='flex flex-col items-center gap-4 mt-10'>
                        <div className='text-sm text-gray-600'>
                            Page {currentPage} sur {totalPages} ({filteredBooks.length} livres)
                        </div>
                        
                        <div className='flex items-center space-x-2'>
                            <button
                                onClick={() => goToPage(currentPage - 1)}
                                disabled={currentPage === 1}
                                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                                    currentPage === 1 
                                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                                    : 'bg-white text-gray-700 hover:bg-orange-500 hover:text-white border border-gray-300'
                                }`}
                            >
                                Précédent
                            </button>

                            {getPageNumbers().map((page, idx) => (
                                page === '...' ? (
                                    <span key={`ellipsis-${idx}`} className="px-2 text-gray-500">...</span>
                                ) : (
                                    <button
                                        key={page}
                                        onClick={() => goToPage(page as number)}
                                        className={`px-4 py-2 rounded-lg font-medium transition-all ${
                                            currentPage === page
                                            ? 'bg-orange-500 text-white shadow-lg transform scale-110'
                                            : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                                        }`}
                                    >
                                        {page}
                                    </button>
                                )
                            ))}

                            <button
                                onClick={() => goToPage(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                                    currentPage === totalPages
                                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                    : 'bg-white text-gray-700 hover:bg-orange-500 hover:text-white border border-gray-300'
                                }`}
                            >
                                Suivant
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Filterbook;