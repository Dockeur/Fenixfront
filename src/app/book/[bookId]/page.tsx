'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useRouter } from "next/navigation";
import Image from 'next/image';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBookDetails, fetchBooks } from '@/src/store/features/book/bookSlice';
import { AppDispatch, RootState } from '@/src/store/store';
import MainLayout from "../../components/partials/mainlayout";

import OrderModal from "../../components/OrderModal";
import { User, Globe, Calendar, BookOpen, Info, ShoppingCart } from 'lucide-react';
import { getImageUrl } from "../../components/Url";

export default function BookDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();

  const { selectedBook, books: allBooks, loading, error } = useSelector((state: RootState) => state.books);
  const [selectedFormat, setSelectedFormat] = useState<'physical' | 'digital'>('physical');
  const [activeTab, setActiveTab] = useState<'description' | 'details'>('description');
  const [relatedTab, setRelatedTab] = useState<'author' | 'category'>('author');
  const [orderOpen, setOrderOpen] = useState(false);

  const bookId = params?.bookId ? Number(params.bookId) : null;

  useEffect(() => {
    window.scrollTo(0, 0);
    if (bookId && !isNaN(bookId)) {
      dispatch(fetchBookDetails(bookId));
      dispatch(fetchBooks());
    }
  }, [bookId, dispatch]);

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

  if (loading && !selectedBook) {
    return (
      <MainLayout>
        <div className="flex justify-center items-center min-h-screen">
          <div className="flex flex-col items-center gap-4">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-[var(--fenix-blue)] border-t-transparent" />
            <p className="text-sm font-medium text-[var(--fenix-muted)]">Chargement du livre...</p>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (error || !selectedBook) {
    return (
      <MainLayout>
        <div className="flex min-h-[60vh] items-center justify-center px-4 pt-28">
          <div className="w-full max-w-md rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
            <p className="text-sm font-bold text-red-600">Livre introuvable</p>
            <p className="mt-2 text-sm text-red-500">{error || "Ce livre n'existe pas ou a été supprimé."}</p>
            <Link
              href="/livre"
              className="mt-4 inline-block rounded-xl bg-[var(--fenix-blue)] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--fenix-blue-dark)]"
            >
              Retour au catalogue
            </Link>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="bg-gradient-to-b from-white via-[var(--fenix-sand)]/30 to-white min-h-screen pt-[72px] lg:pt-[168px]">

        <div className="w-full bg-gradient-to-r from-[#1a2d36] to-[var(--fenix-blue-dark)] py-12 border-b border-[var(--fenix-border)]">
          <div className="container flex flex-col lg:flex-row gap-12">
            <div className="lg:w-[35%] w-full flex justify-center">
              <div className="relative w-full max-w-[380px] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20">
                <Image
                  src={getImageUrl('books', selectedBook.image)}
                  alt={selectedBook.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            <div className="lg:w-[65%] w-full flex flex-col justify-center text-white">
              <span className="bg-[var(--fenix-orange)] text-white text-xs font-bold px-3 py-1 rounded-full w-fit mb-4 uppercase tracking-wider">
                {selectedBook.status || 'Disponible'}
              </span>
              <h1 className="text-3xl md:text-5xl font-black mb-4 leading-tight">
                {selectedBook.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 mb-8 text-white/70 text-sm">
                <div className="flex items-center gap-2">
                  <User size={16} className="text-[var(--fenix-orange)]" />
                  <span className="font-semibold text-white">{authorName}</span>
                </div>
                {selectedBook.language && (
                  <div className="flex items-center gap-2 border-l border-white/20 pl-4">
                    <Globe size={16} className="text-[var(--fenix-orange)]" />
                    <span>{selectedBook.language}</span>
                  </div>
                )}
                {selectedBook.pub_date && (
                  <div className="flex items-center gap-2 border-l border-white/20 pl-4">
                    <Calendar size={16} className="text-[var(--fenix-orange)]" />
                    <span>{selectedBook.pub_date}</span>
                  </div>
                )}
              </div>

              <div className="mb-8">
                <p className="text-xs font-bold text-white/50 mb-3 uppercase tracking-wider">Choisir le format :</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => setSelectedFormat('physical')}
                    className={`flex-1 p-4 rounded-xl border-2 transition-all text-left ${
                      selectedFormat === 'physical'
                        ? 'border-[var(--fenix-orange)] bg-white/10 backdrop-blur-sm'
                        : 'border-white/20 hover:border-white/40'
                    }`}
                  >
                    <p className="text-xs font-bold text-white/50 uppercase">Livre Papier</p>
                    <p className="text-2xl font-black">{selectedBook.price_p} <span className="text-sm font-medium">FCFA</span></p>
                  </button>
                  <button
                    onClick={() => setSelectedFormat('digital')}
                    className={`flex-1 p-4 rounded-xl border-2 transition-all text-left ${
                      selectedFormat === 'digital'
                        ? 'border-[var(--fenix-orange)] bg-white/10 backdrop-blur-sm'
                        : 'border-white/20 hover:border-white/40'
                    }`}
                  >
                    <p className="text-xs font-bold text-white/50 uppercase">E-book (PDF)</p>
                    <p className="text-2xl font-black">{selectedBook.price_n} <span className="text-sm font-medium">FCFA</span></p>
                  </button>
                </div>
              </div>

              <button
                onClick={() => setOrderOpen(true)}
                className="w-full md:w-fit px-8 py-4 bg-[var(--fenix-orange)] hover:bg-[#e66e00] text-white rounded-xl font-bold text-base flex items-center justify-center gap-3 transition-all active:scale-95 shadow-lg hover:shadow-xl"
              >
                <ShoppingCart size={20} />
                Commander ce livre
              </button>
            </div>
          </div>
        </div>

        <div className="container py-12">
          <div className="flex gap-6 border-b border-slate-200 mb-8">
            <button
              onClick={() => setActiveTab('description')}
              className={`pb-4 text-base font-bold flex items-center gap-2 transition-all border-b-3 ${
                activeTab === 'description'
                  ? 'border-[var(--fenix-orange)] text-[var(--fenix-text)]'
                  : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              <BookOpen size={18} /> Résumé
            </button>
            <button
              onClick={() => setActiveTab('details')}
              className={`pb-4 text-base font-bold flex items-center gap-2 transition-all border-b-3 ${
                activeTab === 'details'
                  ? 'border-[var(--fenix-orange)] text-[var(--fenix-text)]'
                  : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              <Info size={18} /> Fiche Technique
            </button>
          </div>

          <div className="min-h-[200px]">
            {activeTab === 'description' ? (
              <div className="prose max-w-none text-[var(--fenix-text)] leading-relaxed whitespace-pre-line">
                {selectedBook.description || "Aucun résumé disponible pour cet ouvrage."}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-12">
                {[
                  { label: "Catégorie", value: selectedBook.category },
                  { label: "Niveau", value: selectedBook.niveau },
                  { label: "Date de sortie", value: selectedBook.pub_date },
                  { label: "Langue", value: selectedBook.language },
                  { label: "Éditeur", value: "Fenix Book" },
                ].filter(i => i.value).map((item, idx) => (
                  <div key={idx} className="flex justify-between py-3 border-b border-slate-100">
                    <span className="font-semibold text-[var(--fenix-muted)]">{item.label}</span>
                    <span className="font-bold text-[var(--fenix-text)]">{item.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {(sameAuthorBooks.length > 0 || sameCategoryBooks.length > 0) && (
          <div className="bg-[var(--fenix-sand)]/50 py-16">
            <div className="container">
              <h2 className="text-2xl font-black text-center mb-8 text-[var(--fenix-text)]">Vous aimerez aussi</h2>

              <div className="flex justify-center gap-3 mb-8">
                {sameAuthorBooks.length > 0 && (
                  <button
                    onClick={() => setRelatedTab('author')}
                    className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                      relatedTab === 'author'
                        ? 'bg-[var(--fenix-blue)] text-white shadow-md'
                        : 'bg-white text-[var(--fenix-muted)] border border-slate-200 hover:border-[var(--fenix-blue)]'
                    }`}
                  >
                    Du même auteur
                  </button>
                )}
                {sameCategoryBooks.length > 0 && (
                  <button
                    onClick={() => setRelatedTab('category')}
                    className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                      relatedTab === 'category'
                        ? 'bg-[var(--fenix-blue)] text-white shadow-md'
                        : 'bg-white text-[var(--fenix-muted)] border border-slate-200 hover:border-[var(--fenix-blue)]'
                    }`}
                  >
                    Même catégorie
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {(relatedTab === 'author' ? sameAuthorBooks : sameCategoryBooks).map((item) => (
                  <Link key={item.id} href={`/book/${item.id}`} className="group rounded-2xl border border-[var(--fenix-border)] bg-white p-3 shadow-sm hover:shadow-xl transition-all">
                    <div className="relative aspect-[3/4] mb-3 overflow-hidden rounded-xl">
                      <Image
                        src={getImageUrl('books', item.image)}
                        alt={item.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <h3 className="font-bold text-sm line-clamp-2 mb-1 group-hover:text-[var(--fenix-orange)] transition-colors">{item.title}</h3>
                    <p className="text-[var(--fenix-orange)] font-bold text-xs">{item.price_p} FCFA</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}


      </div>

      {selectedBook && (
        <OrderModal
          isOpen={orderOpen}
          onClose={() => setOrderOpen(false)}
          book={selectedBook}
        />
      )}
    </MainLayout>
  );
}
