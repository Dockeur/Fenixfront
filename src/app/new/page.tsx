"use client"
import React, { useEffect, useState, useMemo } from 'react';
import HeadersecondComponent from '../components/HeadersecondComponent';
import ModalNews from '../components/NewmodalComponent';
import axios from 'axios';
import { API_URL, API_URLE } from '../components/Url';
import MainLayout from '../components/partials/mainlayout';
import { Author } from '@/src/store/features/author/authorSlice';
import { X, Search, SlidersHorizontal } from 'lucide-react';
import SearchableSelect from '../components/sections/SearchableSelect';

export interface Option {
    label: string;
    value: string;
}

export interface NewsData {
    id: number;
    name: string;
    description: string;
    newsdate: string;
    image: File | null;
    type: string;
    frome: string;
    user_id: string;
}

const Newspage: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [news, setNews] = useState<NewsData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedType, setSelectedType] = useState('');
    const [selectedAuthor, setSelectedAuthor] = useState('');
    const [selectedDate, setSelectedDate] = useState('');
    const [searchText, setSearchText] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [showFilters, setShowFilters] = useState(false);
    const [newst, setNewst] = useState<NewsData | null>(null);
    const itemsPerPage = 6;

    const typeOptions = useMemo(() => [
        { label: 'Tous les types', value: '' },
        { label: 'Nouvelles Publications', value: 'Nouvelles Publications' },
        { label: 'Prix Littéraires', value: 'Prix Littéraires' },
        { label: 'Critiques Littéraires', value: 'Critiques Littéraires' },
        { label: 'Événements Littéraires', value: 'Événements Littéraires' },
        { label: "Interviews d'Auteurs", value: "Interviews d'Auteurs" },
        { label: "Tendances Littéraires", value: "Tendances Littéraires" },
        { label: "Adaptations Cinématographiques", value: "Adaptations Cinématographiques" },
        { label: "Littérature et Société", value: "Littérature et Société" },
        { label: "Littérature Internationale", value: "Littérature Internationale" },
    ], []);

    const [authorOptions, setAuthorOptions] = useState<Option[]>([]);

    useEffect(() => {
        window.scrollTo(0, 0);
        const fetchData = async () => {
            try {
                setLoading(true);
                const [newsRes, authorsRes] = await Promise.all([
                    axios.get(`${API_URL}/getnews`),
                    axios.get(`${API_URL}/allauthor`)
                ]);
                const newsData = newsRes.data?.data || newsRes.data || [];
                setNews(Array.isArray(newsData) ? newsData : []);
                const authorsData = authorsRes.data?.data || authorsRes.data || [];
                setAuthorOptions([
                    { label: 'Tous les auteurs', value: '' },
                    ...(Array.isArray(authorsData) ? authorsData : []).map((a: Author) => ({
                        label: a.name,
                        value: String(a.id)
                    })).sort((a: any, b: any) => a.label.localeCompare(b.label))
                ]);
            } catch (err) {
                setError('Impossible de charger les actualités.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const filteredNews = useMemo(() => {
        let result = [...news];

        if (searchText) {
            const lower = searchText.toLowerCase();
            result = result.filter(n =>
                n.name?.toLowerCase().includes(lower) ||
                n.description?.toLowerCase().includes(lower)
            );
        }
        if (selectedType) {
            result = result.filter(n => n.type === selectedType);
        }
        if (selectedDate) {
            result = result.filter(n =>
                new Date(n.newsdate).toLocaleDateString() === new Date(selectedDate).toLocaleDateString()
            );
        }
        if (selectedAuthor) {
            result = result.filter(n => String(n.user_id) === selectedAuthor);
        }

        return result;
    }, [news, searchText, selectedType, selectedDate, selectedAuthor]);

    useEffect(() => {
        setCurrentPage(1);
    }, [searchText, selectedType, selectedDate, selectedAuthor]);

    const totalPages = Math.ceil(filteredNews.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentNews = filteredNews.slice(startIndex, startIndex + itemsPerPage);

    const opennew = (item: NewsData) => {
        setIsModalOpen(true);
        setNewst(item);
    };

    const resetFilters = () => {
        setSearchText('');
        setSelectedType('');
        setSelectedDate('');
        setSelectedAuthor('');
    };

    const hasActiveFilters = searchText || selectedType || selectedDate || selectedAuthor;

    return (
        <MainLayout>
            <ModalNews isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} news={newst} />

            <div className="bg-[radial-gradient(circle_at_top,_#fffaf3_0%,_#f9fafb_35%,_#eef5f8_100%)] min-h-screen">
                <HeadersecondComponent
                    title="Découvrez nos actualités"
                    subtitle="Restez informé de toutes les nouvelles littéraires, événements et interviews."
                />

                <div className="mx-auto flex w-full max-w-7xl -mt-8 items-center justify-center px-4 pb-10">
                    <div className="w-full rounded-2xl border border-[var(--fenix-border)] bg-white/95 p-5 shadow-xl backdrop-blur-sm sm:p-7 lg:p-8">
                        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--fenix-blue)]">Filtrer</p>
                                <h2 className="mt-1 text-lg font-black text-[var(--fenix-text)]">Explorez les actualités</h2>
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
                                placeholder="Rechercher un titre, une description..."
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
                                label="Type"
                                placeholder="Tous les types"
                                options={typeOptions}
                                value={selectedType}
                                onChange={setSelectedType}
                            />
                            <div className="flex flex-col">
                                <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600">Date</label>
                                <input
                                    type="date"
                                    value={selectedDate}
                                    onChange={(e) => setSelectedDate(e.target.value)}
                                    className="h-[60px] rounded-[14px] border border-[#e8e0d7] bg-white px-4 text-sm text-slate-700 outline-none transition hover:border-[#cfc1af] focus:border-[#357E96] focus:ring-4 focus:ring-[#357E96]/10"
                                />
                            </div>
                            <SearchableSelect
                                label="Auteur"
                                placeholder="Tous les auteurs"
                                options={authorOptions}
                                value={selectedAuthor}
                                onChange={setSelectedAuthor}
                            />
                        </div>
                    </div>
                </div>

                <div className="mx-auto w-full max-w-7xl px-4 pb-16">
                    {loading ? (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {Array.from({ length: 6 }).map((_, i) => (
                                <div key={i} className="animate-pulse rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
                                    <div className="h-[200px] bg-slate-200" />
                                    <div className="p-6 space-y-3">
                                        <div className="h-4 w-20 rounded-full bg-slate-200" />
                                        <div className="h-3 w-full rounded bg-slate-200" />
                                        <div className="h-3 w-3/4 rounded bg-slate-200" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : error ? (
                        <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
                            <p className="text-sm font-bold text-red-600">{error}</p>
                            <button onClick={() => window.location.reload()} className="mt-4 rounded-xl bg-[var(--fenix-blue)] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--fenix-blue-dark)]">
                                Réessayer
                            </button>
                        </div>
                    ) : filteredNews.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 px-6 py-12 text-center shadow-sm">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--fenix-orange-light)]">
                                <span className="text-2xl">📰</span>
                            </div>
                            <p className="text-xl font-black text-[var(--fenix-text)]">Aucune actualité trouvée</p>
                            <p className="mt-2 text-sm text-[var(--fenix-muted)]">Essayez d&apos;autres filtres ou réinitialisez la recherche.</p>
                            <button onClick={resetFilters} className="mt-5 rounded-xl bg-[var(--fenix-blue)] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--fenix-blue-dark)] active:scale-95">
                                Effacer les filtres
                            </button>
                        </div>
                    ) : (
                        <>
                            <p className="mb-4 text-sm text-[var(--fenix-muted)]">
                                <span className="font-bold text-[var(--fenix-text)]">{filteredNews.length}</span> actualité{filteredNews.length > 1 ? 's' : ''} trouvée{filteredNews.length > 1 ? 's' : ''}
                            </p>
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {currentNews.map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => opennew(item)}
                                        className="group text-left rounded-2xl border border-[var(--fenix-border)] bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                                    >
                                        <div className="h-[200px] w-full overflow-hidden relative">
                                            <img
                                                src={`${API_URLE}/images/news/${item.image}`}
                                                alt={item.name}
                                                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                                            />
                                        </div>
                                        <div className="p-6">
                                            <div className="flex items-center gap-3 mb-3">
                                                <span className="bg-[var(--fenix-orange-light)] text-[var(--fenix-orange)] text-[11px] font-bold px-3 py-1 rounded-full">
                                                    {item.newsdate}
                                                </span>
                                                {item.type && (
                                                    <span className="text-[11px] font-medium text-[var(--fenix-muted)]">
                                                        {item.type}
                                                    </span>
                                                )}
                                            </div>
                                            <h3 className="font-bold text-[var(--fenix-text)] line-clamp-2 mb-2 group-hover:text-[var(--fenix-orange)] transition-colors">
                                                {item.name}
                                            </h3>
                                            <p className="text-xs text-[var(--fenix-muted)] line-clamp-3 mb-4">
                                                {item.description}
                                            </p>
                                            <span className="inline-flex items-center rounded-xl bg-[var(--fenix-blue)] px-4 py-2 text-[11px] font-bold text-white transition group-hover:bg-[var(--fenix-blue-dark)]">
                                                EN SAVOIR PLUS
                                            </span>
                                        </div>
                                    </button>
                                ))}
                            </div>

                            {totalPages > 1 && (
                                <div className="mt-10 flex flex-wrap justify-center gap-2">
                                    <button
                                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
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
                                            onClick={() => setCurrentPage(index + 1)}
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
                                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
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
        </MainLayout>
    );
}

export default Newspage;
