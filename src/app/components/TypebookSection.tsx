'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import 'aos/dist/aos.css';

import { fetchBooks } from '@/src/store/features/book/bookSlice';
import { AppDispatch } from '@/src/store/store';
import { API_URL, API_URLE } from './Url';
import { Author } from '@/src/store/features/author/authorSlice';

export interface Book {
  id?: number;
  title: string;
  description: string;
  category: string;
  language: string;
  image: File | null;
  status: string;
  niveau: string;
  pub_date: string;
  price_n: string;
  price_p: string;
  user_id: string;
  author_id: string;
  author: Author[] | Author;
}

const Typebook: React.FC = () => {
  const [filter, setFilter] = useState<string>('nouveaute');
  const [books, setBooks] = useState<Book[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  useEffect(() => {
    dispatch(fetchBooks());
  }, [dispatch]);

  const getBooks = async () => {
    try {
      const response = await axios.get(`${API_URL}/getbook`);
      setBooks(response.data);
    } catch (error) {
      console.error('Erreur lors de la récupération des livres:', error);
    }
  };

  useEffect(() => {
    getBooks();
  }, []);

  const filteredBooks = useMemo(() => {
    if (!books.length) {
      return [];
    }

    return books.filter((item) => {
      if (filter === 'nouveaute') return item.status === 'Nouveauté';
      if (filter === 'A paraitre') return item.status === 'A paraitre';
      return true;
    });
  }, [books, filter]);

  const itemsPerPage = 6;
  const totalPages = Math.max(1, Math.ceil(filteredBooks.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentNews = filteredBooks.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (pageNumber: number) => setCurrentPage(pageNumber);

  const truncateDescription = (description: string, maxLength: number) =>
    description.length > maxLength ? `${description.slice(0, maxLength)}...` : description;

  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  if (!books.length && !currentNews.length && !filter) {
    return (
      <section className='mx-auto flex w-full flex-col'>
        <div className='container mx-auto px-4 py-10'>
          <div className='animate-pulse space-y-4'>
            <div className='h-10 w-56 rounded-full bg-slate-200' />
            <div className='grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3'>
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className='h-[360px] rounded-[22px] bg-slate-200' />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className='mx-auto flex w-full flex-col'>
      <div className='mx-auto flex h-[80px] w-full max-w-6xl overflow-hidden rounded-t-[18px] text-white shadow-lg'>
        <div className='flex h-full w-1/2 flex-col items-center'>
          <button
            type='button'
            className={`min-h-[66px] w-full font-bold uppercase transition ${filter === 'nouveaute' ? 'bg-[#FF7B00]' : 'bg-[#1a1d20]'}`}
            onClick={() => setFilter('nouveaute')}
          >
            Nouveautés
          </button>
          {filter === 'nouveaute' && (
            <div className='-mt-1 flex justify-center'>
              <Image src='/assets/Vector.png' alt='' width={30} height={50} className='h-auto w-auto' />
            </div>
          )}
        </div>

        <div className='flex h-full w-1/2 flex-col items-center'>
          <button
            type='button'
            className={`min-h-[66px] w-full font-bold uppercase transition ${filter === 'A paraitre' ? 'bg-[#FF7B00]' : 'bg-[#1a1d20]'}`}
            onClick={() => setFilter('A paraitre')}
          >
            À paraître
          </button>
        </div>
      </div>

      <div className='container mx-auto grid grid-cols-1 gap-6 px-4 py-10 md:grid-cols-2 xl:grid-cols-3'>
        {currentNews.length ? (
          currentNews.map((item, index) => (
            <Link
              key={item.id}
              href={`/book/${item.id}`}
              className='group block overflow-hidden rounded-[22px] border border-slate-200 bg-white/90 shadow-[0_18px_45px_rgba(29,42,51,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(29,42,51,0.12)]'
              data-aos='zoom-in'
              data-aos-delay={index * 150}
            >
              <div className='relative h-[340px] w-full overflow-hidden'>
                <Image
                  src={`${API_URLE}/images/books/${item.image}`}
                  alt={item.title}
                  fill
                  unoptimized
                  className='object-cover transition duration-500 group-hover:scale-105'
                />
                <div className='absolute left-4 top-4 rounded-full bg-[#F2D873] px-3 py-1 text-[11px] font-semibold uppercase text-slate-900'>
                  {item.status}
                </div>
              </div>

              <div className='space-y-4 p-5'>
                <p className='text-xs font-semibold uppercase tracking-[0.18em] text-[#357E96]'>Edition littéraire</p>
                <h3 className='min-h-[52px] text-lg font-bold uppercase text-slate-800'>
                  {truncateDescription(item.title, 30)}
                </h3>
                <p className='text-sm leading-6 text-slate-600'>
                  {truncateDescription(item.description, 85)}
                </p>

                <div className='flex items-center justify-between pt-2'>
                  <span className='text-sm font-bold text-[#FF7B00]'>Voir plus</span>
                  <span className='flex h-11 w-11 items-center justify-center rounded-full bg-[#357E96] text-white transition group-hover:bg-[#FF7B00]'>
                    <svg width='16' height='16' viewBox='0 0 24 24' fill='none' aria-hidden='true'>
                      <path d='M5 12h14M13 5l7 7-7 7' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className='col-span-full py-12 text-center text-lg font-medium text-slate-500'>
            Aucun livre trouvé pour cette sélection.
          </div>
        )}
      </div>

      {filteredBooks.length > itemsPerPage && (
        <div className='flex w-full justify-center gap-3 pb-10 pt-2'>
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index + 1}
              type='button'
              onClick={() => handlePageChange(index + 1)}
              className={`h-10 w-10 rounded-full border text-sm font-semibold transition ${
                currentPage === index + 1
                  ? 'border-[#357E96] bg-[#357E96] text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-[#FF7B00] hover:text-[#FF7B00]'
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      )}

      <div className='flex w-full justify-center pb-16 pt-4'>
        <button
          type='button'
          onClick={() => router.push('/livre')}
          className='flex items-center justify-center gap-3 rounded-[12px] border border-[#357E96] bg-white px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] text-[#357E96] transition hover:bg-[#357E96] hover:text-white md:px-8'
          data-aos='zoom-in'
        >
          <Image src='/assets/right.png' alt='' width={20} height={20} />
          <span>Découvrir nos nouveaux livres</span>
        </button>
      </div>
    </section>
  );
};

export default Typebook;