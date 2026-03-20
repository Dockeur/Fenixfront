"use client"

import React, { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import Image from 'next/image';
import axios from 'axios';

// --- Imports Redux et Types (Vérifiez les chemins) ---
import { RootState, AppDispatch } from '@/src/store/store';
import { fetchAuthors } from '@/src/store/features/author/authorSlice';
import { Author } from '@/src/store/features/author/authorSlice';
import { fetchBooks } from '@/src/store/features/book/bookSlice';
import { Book } from '@/src/store/features/book/bookSlice'; // Assurez-vous d'avoir ce type
// --- Import de l'URL de l'API (Vérifiez le chemin) ---
import { API_URL, API_URLE } from './Url';
// Import de votre composant InputComponent
import InputComponent from '../components/InputComponent';

// --- Interfaces Locales ---
export interface Option {
    label: string;
    value: string;
}
export interface Count {
    authors_count: number;
    books_count: number;
}
// --------------------------------------------------------------------------

const Filter: React.FC = () => {
    // Hooks Redux et Next.js
    const dispatch = useDispatch<AppDispatch>();
    const router = useRouter();

    // Données provenant du Store Redux
    const allbooks = useSelector((state: RootState) => state.books.books) as Book[];
    const authorsState = useSelector((state: RootState) => state.authors.authors);
    // const booksLoading = useSelector((state: RootState) => state.books.loading); 

    // --- Options de Filtre Statiques ---
    // J'ai renommé en minuscule pour suivre la convention
    const dispoOptions: Option[] = [
        { label: 'Disponibilité', value: '' },
        { label: 'Nouveauté', value: 'Nouveauté' },
        { label: 'A paraitre', value: 'A paraitre' },
        { label: 'Meilleure vente', value: 'Meilleure vente' },
        { label: 'En promotion', value: 'En promotion' }
    ];

    const catalogueOptions: Option[] = [
        { label: 'Catalogue', value: '' },
        { label: 'Développement personnel', value: 'Développement personnel' },
        { label: 'Histoire et culture', value: 'Histoire et culture' },
        { label: 'Science et technologie', value: 'Science et technologie' },
        { label: 'Arts et loisirs', value: 'Arts et loisirs' },
        { label: 'Education et Pédagogie', value: 'Education et Pédagogie' }
    ];

    const langueOptions: Option[] = [
        { label: 'Langue', value: '' },
        { label: 'Francais', value: 'francais' },
        { label: 'Anglais', value: 'anglais' },
        { label: 'Espagnol', value: 'espagnol' },
        { label: 'Allemand', value: 'allemand' }
    ];

    const etudeOptions: Option[] = [
        { label: 'Niveau d’étude', value: '' },
        { label: 'Elève', value: 'Elève' },
        { label: 'Etudiant', value: 'Etudiant' },
        { label: 'Professionnel', value: 'Professionnel' },
        { label: 'Chercheur', value: 'Chercheur' },
        { label: 'Lecteur occasionnel', value: 'Lecteur occasionnel' },
        { label: 'Lecteur passionné', value: 'Lecteur passionné' },
    ];

    // --- État Local des Filtres ---
    const [authorOptions, setAuthorOptions] = useState<Option[]>([]);
    const [selectedAuthor, setSelectedAuthor] = useState<string>('');
    const [selectedFormat, setSelectedFormat] = useState<string>('');
    const [selectedDispo, setSelectedDispo] = useState<string>('');
    const [selectedCatalogue, setSelectedCatalogue] = useState<string>('');
    const [selectedLangue, setSelectedLangue] = useState<string>('');
    const [selectedEtude, setSelectedEtude] = useState<string>('');
    const [selectedDate, setSelectedDate] = useState<string>('');
    const [title, setTitle] = useState<string>('');
    const [countData, setCountData] = useState<Count | null>(null);

    // --- Chargement des données initiales (RÉACTIVÉ) ---
    useEffect(() => {
        // Chargement des auteurs et des livres via Redux Thunks
        dispatch(fetchAuthors());
        dispatch(fetchBooks());

    const getCounts = async () => {
    try {
       
        if (!API_URLE) {
            console.error("API_URLE n'est pas défini.");
            return;
        }

      
        const response = await axios.get(`${API_URL}/count`);

      
        setCountData(response.data);
    } catch (error) {
        console.error('Erreur lors de la récupération des statistiques:', error);
    }
};
        getCounts();

        // Si vous utilisez AOS, décommentez ceci:
        // AOS.init(); 
    }, [dispatch]); // Dépendance: dispatch

    // Met à jour les options d'auteur lorsque les données Redux changent
    useEffect(() => {
        if (authorsState.length > 0) {
            const options: Option[] = [
                { label: 'Auteur', value: '' },
                ...authorsState.map((author: Author) => ({
                    label: author.name,
                    value: author.id.toString()
                }))
            ];
            setAuthorOptions(options);
        }
    }, [authorsState]);

    // --- Logique de Filtrage (Optimisée avec useMemo) ---
    const filteredBooks = useMemo(() => {
        return allbooks.filter(book => {
            const normalizedTitle = book.title?.toLowerCase() || "";
            const searchTerm = title?.toLowerCase() || "";

            const matchesTitle = searchTerm ? normalizedTitle.includes(searchTerm) : true;
            // Conversion en chaîne pour la comparaison
            const matchesAuthor = selectedAuthor ? book.author_id?.toString() === selectedAuthor : true;
            // Logique de Format (basée sur price_n)
            const matchesFormat = selectedFormat ? book.price_n?.toString() === selectedFormat : true;
            const matchesDispo = selectedDispo ? book.status === selectedDispo : true;
            const matchesCatalogue = selectedCatalogue ? book.category === selectedCatalogue : true;
            const matchesLangue = selectedLangue ? book.language === selectedLangue : true;
            const matchesEtude = selectedEtude ? book.niveau === selectedEtude : true;
            const matchesDate = selectedDate ? book.pub_date === selectedDate : true;

            return matchesTitle
                && matchesAuthor
                && matchesFormat
                && matchesDispo
                && matchesCatalogue
                && matchesLangue
                && matchesEtude
                && matchesDate;
        });
    }, [allbooks, title, selectedAuthor, selectedFormat, selectedDispo, selectedCatalogue, selectedLangue, selectedEtude, selectedDate]);


    // --- Logique de Pagination ---
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6; // Augmenté à 6 pour mieux visualiser
    const totalPages = Math.ceil(filteredBooks.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentBooks = filteredBooks.slice(startIndex, startIndex + itemsPerPage);

    const handlePageChange = (pageNumber: number) => {
        if (pageNumber < 1 || pageNumber > totalPages) return;
        setCurrentPage(pageNumber);
        // Optionnel : remonter la page en haut après le changement
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Réinitialise la page courante lors du changement de filtre
    useEffect(() => {
        // Cette ligne est cruciale : si filteredBooks change, on revient à la page 1
        setCurrentPage(1);
    }, [filteredBooks]);


    // --- Fonctions utilitaires ---
    const resetFilters = () => {
        // Réinitialise tous les états de filtre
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

    const truncateDescription = (description: string, maxLength: number): string => {
        return description.length > maxLength ? `${description.slice(0, maxLength)}...` : description;
    };

    // Rendu du composant
    return (
        <div className='w-full opacitybackcolor h-auto'>
            <div className='w-full container flex flex-col mx-auto justify-center'>

                {/* Section Filtre */}
                <div className="w-full h-auto bg_gray transform rounded-md shadow-md xl:-translate-y-20 -translate-y-40 pt-10 pb-10 xl:pb-10 xl:px-20 md:px-10 px-5 flex flex-col gap-6">
                    <div className='relative'>
                        <input
                            type="text"
                            name='title'
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className='w-full px-3 h-[58px] rounded-[5px] bg-white'
                            placeholder='Recherche titre, auteur'
                        />
                    </div>

                    <div className='grid xl:grid-cols-3 md:grid-cols-3 grid-cols-1 gap-3 lg:px-10 '>
                        <InputComponent
                            options={authorOptions}
                            first='Auteur'
                            onSelect={option => setSelectedAuthor(option ? option.value : '')}
                        />
                        {/* Remis un placeholder pour le format qui était commenté */}
                        <InputComponent
                            options={[{ label: 'Format', value: '' }, { label: 'Broché', value: 'broche' }]} // Placeholder
                            first='Format'
                            onSelect={option => setSelectedFormat(option ? option.value : '')}
                        />
                        <InputComponent
                            options={dispoOptions}
                            first='Disponibilité'
                            onSelect={option => setSelectedDispo(option ? option.value : '')}
                        />
                        <InputComponent
                            options={catalogueOptions}
                            first='Catalogue'
                            onSelect={option => setSelectedCatalogue(option ? option.value : '')}
                        />
                        <InputComponent
                            options={langueOptions}
                            first='Langue'
                            onSelect={option => setSelectedLangue(option ? option.value : '')}
                        />
                        <InputComponent
                            options={etudeOptions}
                            first='Niveau'
                            onSelect={option => setSelectedEtude(option ? option.value : '')}
                        />
                    </div>
                    <div className='flex lg:flex-row flex-col gap-8 justify-center'>
                        <button className='px-[12px] py-[10px] border border-white rounded-[5px] font-bold text-white' onClick={resetFilters}>Réinitialiser</button>
                        {/* Le bouton Rechercher est maintenu ici, mais le filtre est dynamique */}
                        <button className='px-[12px] py-[10px] bg_orange rounded-[5px] font-bold text-white'>Rechercher</button>
                    </div>
                </div>

                {/* Affichage des Livres Filtrés */}
                {/* Assurez-vous d'ajouter une condition de chargement si nécessaire */}
                {filteredBooks.length > 0 ? (
                    <div className='opacitybackcolor pb-20 transform '>
                        <div className='w-full grid xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-3 grid-cols-1 mx-auto gap-4 pb-10 '>
                            {currentBooks.map((item, index) => (
                               <Link href={`/book/${item.id}`}
                                    key={item.id} // Clé unique nécessaire
                                    className="h-[684px] border border-gray-300 shadow-md cursor-pointer"
                                data-aos="zoom-in" // Désactivé si AOS n'est pas importé
                                data-aos-delay={index * 200}
                                >
                                    {/* Utilisation de next/image pour l'image principale */}
                                    <div className="h-[75%] w-full relative">

                                        <Image
                                            src={`${API_URLE}/images/books/${item.image}`}
                                            alt="Image de fond pour l'en-tête"
                                            priority // Pour les images de l'en-tête, c'est souvent une bonne idée
                                            fill // L'image prend 100% de la hauteur et de la largeur du parent relatif
                                            className="w-full h-full object-cover object-center"
                                        />
                                        {/* <img src={`${API_URLE}/images/books/${item.image}`}
                                                            alt={item.title} className='w-full h-full object-cover object-center' /> */}
                                    </div>
                                    <div className="w-full h-[25%] flex flex-col justify-between p-5">
                                        <div className="flex flex-col gap-3 ">
                                            <div className="bg-[#F2D873] h-[21px] w-[90px] rounded-full text-[11px] text-center 
                                                 flex items-center justify-center px-3 relative"
                                            >
                                                {item.status}
                                            </div>
                                            <p className="font-bold text-[16px]">{item.title}</p>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <Link href={`/book/${item.id}`} className="text-[13px] color_orange cursor-pointer">Voir plus</Link>
                                            <span className="h-[42px] w-[42px] bg_orange rounded-full flex items-center justify-center">
                                                {/* Utilisation de next/image pour la petite icône */}
                                                <Image
                                                    src={`/assets/iconleft.png`} // Supposé être dans /public/assets
                                                    width={17}
                                                    height={13}
                                                    alt="Icone de lien"
                                                />
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className='flex w-full justify-center lg:mt-5 pb-6'>
                                {Array.from({ length: totalPages }, (_, index) => (
                                    <button
                                        key={index + 1}
                                        onClick={() => handlePageChange(index + 1)}
                                        className={`mx-2 px-4 py-2 border rounded ${currentPage === index + 1 ? 'graybackcolor text-white' : 'bg-white graycolor'}`}
                                    >
                                        {index + 1}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                ) : (
                    // Affichage "Aucun livre trouvé"
                    <div className='pb-36 flex justify-center md:text-[20px] text-[14px] font-bold text-center transform -translate-y-24'>
                        Aucun livre trouvé avec ces critères...
                    </div>
                )}


                {/* Section Statistiques */}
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