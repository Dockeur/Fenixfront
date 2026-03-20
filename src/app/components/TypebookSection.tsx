'use client';
import React, { useEffect, useState } from 'react'
// import book1 from "../images/book1.png"


// import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
// import { AppDispatch } from '../store'
// import { fetchBooksAsync } from '../features/booksSlice'
import axios from 'axios'
// import { API_URL, API_URLE } from '../components/Url'

import fleche from "../images/arrow.png"
import Image from 'next/image'

import 'aos/dist/aos.css';
import { fetchBooks } from '@/src/store/features/book/bookSlice'
import { AppDispatch } from '@/src/store/store'
import { API_URL, API_URLE } from './Url'
import Link from 'next/link'
import { useRouter } from 'next/navigation';
import { Author } from '@/src/store/features/author/authorSlice';


// interface Author {
//   id: number;
//   name: string;
//   gender: string;
//   country: string;
//   imageauthor: File | null; // ou string si vous voulez stocker l'URL de l'image
//   description: string;
//   date_nais: string; // Format de date, par exemple "YYYY-MM-DD"
//   email: string;
// }

export interface Book {
  id?: number; // Optionnel pour un nouvel livre
  title: string;
  description: string;
  category: string;
  language: string;
  image: File | null; // Pour gérer les fichiers d'image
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
  const [filter, setFilter] = useState('nouveaute'); // État pour le filtre

  const dispatch = useDispatch<AppDispatch>(); // Typage du dispatch
  // const { books} = useSelector((state: RootState) => state.books);
  const [books, setBooks] = useState<Book[]>([]);


  useEffect(() => {
    +
      dispatch(fetchBooks());
  }, [dispatch]);


  const getBooks = async () => {
    try {
      const response = await axios.get(`${API_URL}/getbook`,);
      setBooks(response.data);
    } catch (error) {
      console.error('Erreur lors de la récupération des livres:', error);
      throw error;
    }
  };

  useEffect(() => {
    getBooks()
  }, [])


  // Fonction pour filtrer les livres selon le filtre sélectionné
  const filteredBooks = books.filter((item) => {
    if (filter === 'nouveaute') {
      return item.status === 'Nouveauté';
    } else if (filter === 'A paraitre') {
      return item.status == 'A paraitre';
    }
    return true; // Pour le cas où le filtre n'est ni 'nouveaute' ni 'A PARAITRE'
  });

  // const navigate = useNavigate();
  // useEffect(() => {
  //   AOS.init({
  //     duration: 1000, // Durée de l'animation
  //     easing: 'ease-in-out', // Type d'accélération
  //   });
  // }, []);

  const truncateDescription = (description: string, maxLength: number): string => {
    return description.length > maxLength ? `${description.slice(0, maxLength)}...` : description;
  };


  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const totalPages = Math.ceil(filteredBooks.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentNews = filteredBooks.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  const router = useRouter();
  return (
    <div className='w-full lg:h-auto h-auto flex flex-col mx-auto'>
      <div className='w-full h-[80px] text-white font-bold flex' >
        <div className='w-1/2 h-full flex flex-col items-center'>
          <button
            className={`w-full min-h-[66px] ${filter === 'nouveaute' ? 'bg_orange' : 'bg-black'} outline-none`}
            onClick={() => setFilter('nouveaute')}
          >
            NOUVEAUTÉ
          </button>
          <div className={` ${filter === 'nouveaute' ? 'block' : 'hidden'} outline-none`}>
            <Image
              src="/assets/Vector.png"
              alt="Image de fond pour l'en-tête"
               width={30}
               height={50}
              className="object-cover" // S'assure que l'image couvre sans être déformée
            />
          </div>
        </div>
        <div className='w-1/2 h-full flex flex-col items-center '>
          <button
            className={`w-full min-h-[66px] uppercase ${filter === 'A paraitre' ? 'bg_orange' : 'bg-black'} outline-none`}
            onClick={() => setFilter('A paraitre')}
          >
            à paraître
          </button>
          <div className={` ${filter === 'A paraitre' ? 'block' : 'hidden'} outline-none`}>
            {/* <img src={vector} alt="" /> */}
          </div>
        </div>
      </div>
      <div className=' h-auto grid xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6 justify-center mx-auto container md:py-20 '>
        {
          filteredBooks ?
            currentNews.map((item: any, index) => {
              return (
               <Link href={`/book/${item.id}`}
                  className='h-auto  relative  space-y-3 cursor-pointer mt-10 shadow-xl p-10' onClick={() => router.push(`book/${item.id}`)} key={item.id}
                  data-aos="zoom-in" // Animation de zoom
                  data-aos-delay={index * 200}
                >
                  <div className={`py-1 px-2 text-[13px] ${item.status === 'Nouveauté' ? 'bg-[#F2D873]' : 'bg-black text-white'} inline-block rounded-full`}>
                    {item.status}
                  </div>
                  <div className='lg:h-auto  w-full'>
                    <img src={`${API_URLE}/images/books/${item.image}`}
                      alt={item.title} className='w-full h-full object-cover object-center' />
                  </div>
                  <div>
                    {/* ${item.image} */}
                  </div>
                  
                  <p className='text-[16px] h-[35px] font-bold uppercase'>
                    
                    {truncateDescription(item.title, 30)}
                  </p>
                  <p className='text-[11px]'>
                    {truncateDescription(item.description, 50)}
                    {/* {item.description} */}
                  </p>
                  <Link href={`/book/${item.id}`} className='text-[11px] orangecolor font-bold flex'>
                    Voir plus
                    {/* <img src={fleche} alt="" /> */}
                  </Link>
                </Link>
              )
            }) :
            <p>Aucun livre ...</p>
        }


      </div>
      <div className='flex w-full justify-center lg:mt-5 mt-10 pb-10'>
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

      <div className='w-full flex justify-center md:pb-28 pb-10 md:mt-0 mt-5'>
        <button onClick={() => router.push('/livre')} className='flex items-center justify-center text-[12px] lg:text-[16px] graycolor lg:w-[360.18px] md:w-[280px]  px-[12px] py-[10px] rounded-[5px] border-[1px] border-[#007F99] transition-all duration-300 ease-out hover:bg-[#007f99] hover:text-white'
          data-aos="zoom-in"
          // Animation de zoom
          data-aos-anchor-placement="top-bottom"
        >
          <span>
            <Image
              src="/assets/right.png"
              alt="Image de fond pour l'en-tête"
               width={30}
               height={50}
              className="object-cover" // S'assure que l'image couvre sans être déformée
            />

          </span>
          <span>
            DÉCOUVRIR NOS NOUVEAUX LIVRES
          </span>
        </button>
      </div>
    </div>
  )
}

export default Typebook
