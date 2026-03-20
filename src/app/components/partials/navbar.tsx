
"use client"
import React, { useState } from 'react';
// 1. Remplacer les imports d'images natives par 'next/image' pour l'optimisation
import Image from 'next/image'; 
// 2. Remplacer Link de react-router-dom par Link de next/link
import Link from 'next/link'; 
// 3. Remplacer useLocation et useNavigate par les hooks de Next.js
import { usePathname, useRouter } from 'next/navigation'; 
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';
// Supprimer l'import de './navbar.css'; si vous utilisez Tailwind CSS/global CSS

// ⚠️ Assurez-vous d'avoir placé vos images dans le dossier `public` de Next.js:
// Ex: public/images/logo.png, public/images/bookicon.png

// -------------------------------------------------------------------------
// NOTE: Utilisez des chaînes de caractères pour les chemins d'images dans Next.js
// -------------------------------------------------------------------------
const LOGO_SRC = '/images/logo.png';
const BOOK_ICON_SRC = '/assets/bookicon.png';
// const PANIER_SRC = '/images/panier.png'; 


const Navbar: React.FC = () => {
  // 4. Utilisation des hooks de Next.js
  const pathname = usePathname(); // Remplace useLocation().pathname
  const router = useRouter();     // Remplace useNavigate()

  const [isOpen, setIsOpen] = useState(false);

  const lien = [
    { id: 2, text: "Nos livres", link: "/livre" },
    { id: 3, text: "Actualités", link: "/new" },
    { id: 4, text: "Nos auteurs", link: "/author" },
    { id: 5, text: "À propos de nous", link: "/about" },
    { id: 6, text: "Aliv", link: "/association" },
    { id: 7, text: "Contact", link: "/contact" },
  ];

  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };


  return (
    // Utilisez des noms de classes spécifiques pour vos couleurs (ex: bg-custom-gray)
    // car 'opacitybackcolor' et 'graybackcolor' ne sont pas standard Tailwind.
    <div className='w-full lg:h-[161px] z-[999] bg-opacity-90 bg-gray-100 fixed'> 
      <div className='container w-full pb-3 mx-auto flex flex-col justify-between h-full'>
        <header className='flex flex-row justify-between items-center h-3/5 '>
          {/* Remplacement de <Link to="/"> par <Link href="/"> */}
          <Link href="/" passHref>
            {/* 5. Remplacement de <img> par <Image /> */}
            <Image 
              src="/assets/logo.png"
              alt="Logo" 
              width={101} // Largeur de l'image (obligatoire)
              height={114} // Hauteur de l'image (obligatoire)
              className='lg:h-[114px] lg:w-[101px] h-[84px] w-[73px]' 
            />
            
          </Link>
          <div className='flex items-center gap-6'>
            {/* Remplacement de onClick={() => navigate("/download")} par onClick={() => router.push("/download")} */}
            <button 
              onClick={() => router.push("/manuscrit")} 
              // Remplacez 'graybackcolor' par une classe Tailwind CSS ou personnalisée
              className='h-[44px] px-5 rounded-md bg_gray md:flex items-center gap-2 hidden cursor-pointer'
            >
              <span>
                {/* 5. Remplacement de <img> par <Image /> */}
                <Image 
                  src={BOOK_ICON_SRC} 
                  alt="Book Icon" 
                  width={24} // Définir la taille réelle de l'icône
                  height={24} 
                />
              </span>
              <span className='text-[16px] text-white font-[400]'>Soumettre un manuscrit</span>
            </button>
            <div className='md:flex gap-2 hidden'>
              <a href='https://web.facebook.com/profile.php?id=61584435946854' target="_blank" rel="noopener noreferrer" className='cursor-pointer'><FaFacebook size={25} /></a>
              <a href='https://www.instagram.com/editions_fenix4/profilecard/?igsh=MTgzMWR6YWxwOTA0Ng==' target='_blank' rel="noopener noreferrer" className='cursor-pointer'><FaInstagram size={25} /></a>
              <span className='cursor-pointer'><FaLinkedin size={25} /></span>
            </div>

            <button
              className="md:hidden p-2"
              onClick={toggleNavbar}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </header>

        {/* Menu de navigation principal */}
        <nav className={`md:flex flex-col md:flex-row gap-5 items-center mt-2 hidden `}>
          {lien.map((item) => (
            <Link
              key={item.id}
              href={item.link} // Remplacement de 'to' par 'href'
              passHref
              // Remplacement de location.pathname par pathname (le hook de Next.js)
              className={` text-capitalize ${pathname === item.link ? 'orangecolor' : 'text-gray-700'} hover:text-orange-500`}
            >
              {item.text}
            </Link>
          ))}
        </nav>

        {/* Menu Mobile */}
        {isOpen && (
          <nav className={`nav-links ${isOpen ? 'show' : ''} flex flex-col items-center mt-2 z-999 w-full h-screen md:hidden absolute bg-white transition-all duration-500 ease-in-out pt-8 gap-4`}>
            <button onClick={toggleNavbar} className="absolute top-4 right-4 text-2xl font-bold">
              ✖
            </button>
            {lien.map((item) => (
              <Link
                key={item.id}
                href={item.link} // Remplacement de 'to' par 'href'
                passHref
                className={`ml-5 text-capitalize ${pathname === item.link ? 'orangecolor' : 'text-gray-700'} hover:text-orange-500`}
              >
                {item.text}
              </Link>
            ))}
            {/* Bouton Soumettre Manuscrit (Mobile) */}
            <button 
              onClick={() => router.push("/manuscrit")} 
              className='h-[48px] w-[275px] px-5 rounded-md bg_gray flex items-center justify-center gap-2 ml-5 cursor-pointer '
            >
              <span>
                <Image 
                  src={BOOK_ICON_SRC} 
                  alt="Book Icon" 
                  width={24} 
                  height={24} 
                  className='w-6' 
                />
              </span>
              <span className='text-[15px] text-white font-[400]'>Soumèttre un manuscrit</span>
            </button>
          </nav>
        )}
      </div>
    </div>
  )
}

export default Navbar