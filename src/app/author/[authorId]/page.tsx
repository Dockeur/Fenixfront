'use client';

import React, { useEffect, useState, useCallback, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { fetchAuthorDetails, AuthorDetail } from "@/src/store/features/author/authorSlice";
import { RootState, AppDispatch } from "@/src/store/store";
import MainLayout from "../../components/partials/mainlayout";
import { getImageUrl } from "../../components/Url";
import { User, Globe, Calendar, BookOpen, MapPin, Mail, Hash } from "lucide-react";

const truncateDescription = (desc: string | undefined, max: number): string => {
    if (!desc) return "";
    return desc.length > max ? `${desc.slice(0, max)}...` : desc;
};

const formatDate = (dateString: string | null) => {
    if (!dateString) return "Non disponible";
    try {
        return new Date(dateString).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' });
    } catch {
        return dateString;
    }
};

export default function AuthorDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();

    const authorId = params?.authorId ? parseInt(params.authorId as string, 10) : null;
    const { selectedAuthor: author, loading, error } = useSelector((state: RootState) => state.authors);

    const [currentPage, setCurrentPage] = useState(1);
    const [activeTab, setActiveTab] = useState<'books' | 'events'>('books');
    const itemsPerPage = 6;

    const books = useMemo(() => author?.books || [], [author]);
    const events = useMemo(() => author?.events || [], [author]);
    const totalPages = Math.ceil((activeTab === 'books' ? books : events).length / itemsPerPage);

    const currentItems = useMemo(() => {
        const items = activeTab === 'books' ? books : events;
        const start = (currentPage - 1) * itemsPerPage;
        return items.slice(start, start + itemsPerPage);
    }, [books, events, currentPage, activeTab]);

    const handlePageChange = useCallback((pageNumber: number) => {
        if (pageNumber >= 1 && pageNumber <= totalPages) {
            setCurrentPage(pageNumber);
            document.getElementById('works-section')?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [totalPages]);

    useEffect(() => {
        window.scrollTo(0, 0);
        if (authorId && !isNaN(authorId)) {
            dispatch(fetchAuthorDetails(authorId));
        }
    }, [authorId, dispatch]);

    useEffect(() => {
        setCurrentPage(1);
    }, [activeTab]);

    if (loading && !author) {
        return (
            <MainLayout>
                <div className="flex min-h-screen items-center justify-center pt-[72px] lg:pt-[168px]">
                    <div className="flex flex-col items-center gap-4">
                        <div className="h-12 w-12 animate-spin rounded-full border-4 border-[var(--fenix-blue)] border-t-transparent" />
                        <p className="text-sm font-medium text-[var(--fenix-muted)]">Chargement du profil...</p>
                    </div>
                </div>
            </MainLayout>
        );
    }

    if (error) {
        return (
            <MainLayout>
                <div className="flex min-h-[60vh] items-center justify-center px-4 pt-[72px] lg:pt-[168px]">
                    <div className="w-full max-w-md rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
                        <p className="text-sm font-bold text-red-600">Erreur de chargement</p>
                        <p className="mt-2 text-sm text-red-500">{error}</p>
                        <Link href="/author" className="mt-4 inline-block rounded-xl bg-[var(--fenix-blue)] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--fenix-blue-dark)]">
                            Retour aux auteurs
                        </Link>
                    </div>
                </div>
            </MainLayout>
        );
    }

    if (!author) {
        return (
            <MainLayout>
                <div className="flex min-h-[60vh] items-center justify-center pt-[72px] lg:pt-[168px]">
                    <p className="text-sm text-[var(--fenix-muted)]">Auteur introuvable.</p>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <div className="bg-gradient-to-b from-white via-[var(--fenix-sand)]/30 to-white min-h-screen">

                {/* Hero */}
                <div className="w-full bg-gradient-to-r from-[#1a2d36] to-[var(--fenix-blue-dark)] pt-[72px] lg:pt-[168px] pb-16">
                    <div className="container flex flex-col lg:flex-row items-center gap-10">
                        <div className="relative w-[200px] h-[200px] lg:w-[260px] lg:h-[260px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20 flex-shrink-0">
                            {author.imageauthor ? (
                                <Image
                                    src={getImageUrl('authors', author.imageauthor)}
                                    alt={author.name}
                                    fill
                                    unoptimized
                                    className="object-cover"
                                />
                            ) : (
                                <div className="w-full h-full bg-white/10 flex items-center justify-center">
                                    <User size={64} className="text-white/40" />
                                </div>
                            )}
                        </div>
                        <div className="text-white text-center lg:text-left">
                            <h1 className="text-3xl font-black md:text-5xl">{author.name}</h1>
                            <div className="mt-4 flex flex-wrap items-center gap-4 justify-center lg:justify-start text-white/70 text-sm">
                                {author.gender && (
                                    <div className="flex items-center gap-2">
                                        <User size={16} className="text-[var(--fenix-orange)]" />
                                        <span>{author.gender}</span>
                                    </div>
                                )}
                                {author.country && (
                                    <div className="flex items-center gap-2 border-l border-white/20 pl-4">
                                        <Globe size={16} className="text-[var(--fenix-orange)]" />
                                        <span>{author.country}</span>
                                    </div>
                                )}
                                {author.date_nais && (
                                    <div className="flex items-center gap-2 border-l border-white/20 pl-4">
                                        <Calendar size={16} className="text-[var(--fenix-orange)]" />
                                        <span>{formatDate(author.date_nais)}</span>
                                    </div>
                                )}
                            </div>
                            <div className="mt-4 flex gap-4 justify-center lg:justify-start">
                                <span className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold">
                                    📚 {books.length} ouvrage{books.length !== 1 ? 's' : ''}
                                </span>
                                {events.length > 0 && (
                                    <span className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold">
                                        📅 {events.length} événement{events.length !== 1 ? 's' : ''}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bio */}
                <div className="container py-12">
                    <div className="rounded-2xl border border-[var(--fenix-border)] bg-white p-6 shadow-sm sm:p-8">
                        <h2 className="text-xl font-black text-[var(--fenix-text)] mb-4">Biographie</h2>
                        <p className="text-sm leading-relaxed text-[var(--fenix-muted)] whitespace-pre-line">
                            {author.description || "Aucune biographie disponible."}
                        </p>
                        {author.email && (
                            <div className="mt-6 flex items-center gap-2 text-sm text-[var(--fenix-muted)]">
                                <Mail size={16} className="text-[var(--fenix-blue)]" />
                                <a href={`mailto:${author.email}`} className="font-medium text-[var(--fenix-blue)] hover:underline">{author.email}</a>
                            </div>
                        )}
                    </div>
                </div>

                {/* Tabs */}
                <div id="works-section" className="container pb-12">
                    <div className="flex gap-3 mb-8">
                        <button
                            onClick={() => setActiveTab('books')}
                            className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                                activeTab === 'books'
                                    ? 'bg-[var(--fenix-blue)] text-white shadow-md'
                                    : 'bg-white text-[var(--fenix-muted)] border border-slate-200 hover:border-[var(--fenix-blue)]'
                            }`}
                        >
                            📚 Ouvrages ({books.length})
                        </button>
                        {events.length > 0 && (
                            <button
                                onClick={() => setActiveTab('events')}
                                className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                                    activeTab === 'events'
                                        ? 'bg-[var(--fenix-blue)] text-white shadow-md'
                                        : 'bg-white text-[var(--fenix-muted)] border border-slate-200 hover:border-[var(--fenix-blue)]'
                                }`}
                            >
                                📅 Événements ({events.length})
                            </button>
                        )}
                    </div>

                    {activeTab === 'books' ? (
                        books.length > 0 ? (
                            <>
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                    {currentItems.map((book: any) => (
                                        <Link key={book.id} href={`/book/${book.id}`} className="group rounded-2xl border border-[var(--fenix-border)] bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all">
                                            <div className="relative aspect-[3/4] overflow-hidden">
                                                <Image
                                                    src={getImageUrl('books', book.image)}
                                                    alt={book.title}
                                                    fill
                                                    unoptimized
                                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                                />
                                                <div className="absolute top-3 left-3 bg-[var(--fenix-orange-light)] text-[var(--fenix-orange)] text-[11px] font-bold px-3 py-1 rounded-full">
                                                    {book.status}
                                                </div>
                                            </div>
                                            <div className="p-5">
                                                <h3 className="font-bold text-[var(--fenix-text)] line-clamp-2 mb-2 group-hover:text-[var(--fenix-orange)] transition-colors">{book.title}</h3>
                                                <p className="text-xs text-[var(--fenix-muted)] line-clamp-2 mb-3">{book.description}</p>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-[var(--fenix-orange)] font-bold text-sm">{book.price_p} FCFA</span>
                                                    <span className="text-[11px] font-bold text-[var(--fenix-orange)]">Voir →</span>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                                {totalPages > 1 && (
                                    <div className="mt-8 flex flex-wrap justify-center gap-2">
                                        <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}
                                            className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${currentPage === 1 ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400' : 'border-slate-200 bg-white text-slate-700 hover:border-[var(--fenix-blue)]'}`}>
                                            Précédent
                                        </button>
                                        {Array.from({ length: totalPages }, (_, i) => (
                                            <button key={i + 1} onClick={() => handlePageChange(i + 1)}
                                                className={`h-10 w-10 rounded-xl border text-sm font-semibold transition ${currentPage === i + 1 ? 'border-[var(--fenix-blue)] bg-[var(--fenix-blue)] text-white shadow-md' : 'border-slate-200 bg-white text-slate-700 hover:border-[var(--fenix-orange)]'}`}>
                                                {i + 1}
                                            </button>
                                        ))}
                                        <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}
                                            className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${currentPage === totalPages ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400' : 'border-slate-200 bg-white text-slate-700 hover:border-[var(--fenix-blue)]'}`}>
                                            Suivant
                                        </button>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 px-6 py-12 text-center">
                                <p className="text-sm text-[var(--fenix-muted)]">Cet auteur n&apos;a pas encore d&apos;ouvrages.</p>
                            </div>
                        )
                    ) : (
                        events.length > 0 ? (
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                                {currentItems.map((event: any) => (
                                    <div key={event.id} className="rounded-2xl border border-[var(--fenix-border)] bg-white p-6 shadow-sm hover:shadow-xl transition-all">
                                        <div className="bg-[var(--fenix-orange-light)] text-[var(--fenix-orange)] text-[11px] font-bold px-3 py-1 rounded-full inline-block mb-3">
                                            {formatDate(event.eventdate)}
                                        </div>
                                        <span className="text-[11px] text-[var(--fenix-muted)] block mb-2">{event.type}</span>
                                        <h3 className="font-bold text-[var(--fenix-text)] mb-2">{event.name}</h3>
                                        <p className="text-xs text-[var(--fenix-muted)] mb-3">{truncateDescription(event.description, 120)}</p>
                                        {event.frome && (
                                            <div className="flex items-center gap-1 text-xs text-[var(--fenix-muted)]">
                                                <MapPin size={12} /> {event.frome}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 px-6 py-12 text-center">
                                <p className="text-sm text-[var(--fenix-muted)]">Aucun événement pour cet auteur.</p>
                            </div>
                        )
                    )}
                </div>

                {/* CTA */}
                <div className="w-full bg-white py-16">
                    <div className="container mx-auto flex flex-col items-center justify-center gap-6 px-4 text-center">
                        <div className="h-[3px] w-[77px] bg-[var(--fenix-orange)]" />
                        <h2 className="text-2xl font-black text-[var(--fenix-text)] md:text-3xl">
                            Souhaites-tu devenir aussi auteur chez nous ?
                        </h2>
                        <button
                            onClick={() => router.push("/manuscrit")}
                            className="rounded-xl bg-[var(--fenix-blue)] px-8 py-4 text-sm font-bold text-white transition-all hover:bg-[var(--fenix-blue-dark)] hover:shadow-lg active:scale-95"
                        >
                            Soumettre mon manuscrit
                        </button>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
