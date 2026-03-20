'use client';
import React, { useEffect, useState } from 'react'
// import person3 from '../images/new1.png'

import right from "../images/right.png"

import axios from 'axios'
import 'aos/dist/aos.css';
import ModalNews from './NewmodalComponent'
import { API_URL, API_URLE } from './Url';
import { useRouter } from 'next/navigation';
import Cardnews from './CardnewsComponent';
import { NewsData } from '../new/page';
// import ModalNews from '../components/NewmodalComponent'


const News: React.FC = () => {
  const router = useRouter();

    const [isModalOpen, setIsModalOpen] = useState(false);


    const[news, setNews]=useState<NewsData[]>([]);
    const[newst, setNewst]=useState<NewsData | null >(null);

    const newopen = (news:NewsData)=>{
        setIsModalOpen(true)
        setNewst(news)

    }

    
    const getBooks = async () => {
        try {
            const response = await axios.get(`${API_URL}/getnews`);
            // Filtrer les actualités de type "interne"
            // const filteredNews = response.data.filter((item:any) => item.frome === "interne");
            setNews(response.data);
        } catch (error) {
            console.error('Erreur lors de la récupération des actualités:', error);
            throw error;
        }
    };

    useEffect(() => {
        getBooks();
    }, []);


    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 3; // Nombre d'articles par page

    // Calculer le nombre total de pages
    const totalPages = Math.ceil(news.length / itemsPerPage);

    // Calculer les articles à afficher sur la page actuelle
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentNews = news.slice(startIndex, startIndex + itemsPerPage);

    // Gérer le changement de page
    const handlePageChange = (pageNumber: React.SetStateAction<number>) => {
        setCurrentPage(pageNumber);
    };

    // useEffect(() => {
    //     AOS.init({
    //         duration: 700, // Durée de l'animation
    //         easing: 'ease-in-out', // Type d'accélération
    //     });
    // }, []);

    const handleClick = () => {
    // Équivalent de: navigate('/dashboard')
    router.push('/news');
  };

    return (
        <div className='w-full h-auto opacitybackcolor md:py-20 py-10'>
            <ModalNews isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} news={newst} />

            <div className='container md:py-10 flex flex-col mx-auto gap-10'>
                <h2 className='texth2 font-bold'
                data-aos="fade-right"
                >Actualités</h2>
                <div className='h-auto grid xl:grid-cols-3 lg:grid-cols-2 grid-cols-1 gap-5'>
                {currentNews.map((item, index) => (
                         <div 
                         key={item.id} 
                         data-aos="fade-up" // Animation de montée
                         data-aos-delay={index * 100} // Délai progressif
                         onClick={()=>newopen(item)}
                     >
                    <Cardnews 
                        imagecard={`${API_URLE}/images/news/${item.image}`}
                        title={item.newsdate}
                        description={item.description}
                    />
                    </div>
                ))}
                </div>
                    <div className='flex w-full justify-center mt-5'>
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
                
                <div className='flex justify-center w-full'>
                    <button onClick={() =>router.push("/news")} className='px-[12px] py-[10px] border-[1px] border-[#007F99] transition-all duration-300 ease-out hover:bg-[#007f99] hover:text-white  rounded-[5px] graycolor flex items-center'>
                        {/* <img src={right} alt="" /> */}
                        <span>DÉCOUVRIR NOS ACTUALITÉS</span>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default News;