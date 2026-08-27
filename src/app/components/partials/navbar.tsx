"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import AuthModal from "../AuthModal";
import UserMenu from "../UserMenu";

const BOOK_ICON_SRC = "/assets/bookicon.png";

const Navbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  const lien = [
    { id: 2, text: "Nos livres", link: "/livre" },
    { id: 3, text: "Actualités", link: "/new" },
    { id: 4, text: "Nos auteurs", link: "/author" },
    { id: 5, text: "À propos de nous", link: "/about" },
    { id: 6, text: "Aliv", link: "/association" },
    { id: 7, text: "Contact", link: "/contact" },
  ];

  const toggleNavbar = () => setIsOpen(!isOpen);

  return (
    <>
      <div className="w-full lg:h-[161px] z-[999] bg-white/80 backdrop-blur-md border-b border-[var(--fenix-border)] fixed shadow-sm">
        <div className="container w-full pb-3 mx-auto flex flex-col justify-between h-full">
          <header className="flex flex-row justify-between items-center h-3/5">
            <Link href="/" passHref>
              <Image
                src="/assets/logo.png"
                alt="Logo Fenix Book"
                width={101}
                height={114}
                className="lg:h-[114px] lg:w-[101px] h-[84px] w-[73px]"
              />
            </Link>
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push("/manuscrit")}
                className="h-[44px] px-5 rounded-lg bg-[var(--fenix-blue)] md:flex items-center gap-2 hidden cursor-pointer transition-all hover:bg-[var(--fenix-blue-dark)] hover:shadow-lg active:scale-95"
              >
                <Image src={BOOK_ICON_SRC} alt="" width={24} height={24} />
                <span className="text-[16px] text-white font-semibold">Soumettre un manuscrit</span>
              </button>
              <div className="md:flex gap-2 hidden">
                <a href="https://web.facebook.com/profile.php?id=61584435946854" target="_blank" rel="noopener noreferrer" className="cursor-pointer text-[var(--fenix-muted)] hover:text-[var(--fenix-blue)] transition-colors"><FaFacebook size={25} /></a>
                <a href="https://www.instagram.com/editions_fenix4/profilecard/?igsh=MTgzMWR6YWxwOTA0Ng==" target="_blank" rel="noopener noreferrer" className="cursor-pointer text-[var(--fenix-muted)] hover:text-[var(--fenix-orange)] transition-colors"><FaInstagram size={25} /></a>
                <span className="cursor-pointer text-[var(--fenix-muted)] hover:text-[var(--fenix-blue)] transition-colors"><FaLinkedin size={25} /></span>
              </div>
              {/* <UserMenu onOpenAuth={() => setAuthOpen(true)} />  */}
              <button className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors" onClick={toggleNavbar}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
                </svg>
              </button>
            </div>
          </header>

          <nav className="md:flex flex-col md:flex-row gap-5 items-center mt-2 hidden">
            {lien.map((item) => (
              <Link
                key={item.id}
                href={item.link}
                className={`text-sm font-medium capitalize transition-colors ${
                  pathname === item.link
                    ? "text-[var(--fenix-orange)] border-b-2 border-[var(--fenix-orange)] pb-0.5"
                    : "text-[var(--fenix-text)] hover:text-[var(--fenix-orange)]"
                }`}
              >
                {item.text}
              </Link>
            ))}
          </nav>

          {isOpen && (
            <nav className="flex flex-col items-center mt-2 z-[999] w-full min-h-screen md:hidden absolute left-0 top-0 bg-white shadow-2xl transition-all duration-300 pt-24 gap-4">
              <button onClick={toggleNavbar} className="absolute top-6 right-6 rounded-full p-2 hover:bg-slate-100 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              {lien.map((item) => (
                <Link
                  key={item.id}
                  href={item.link}
                  onClick={() => setIsOpen(false)}
                  className={`text-base font-medium transition-colors ${
                    pathname === item.link ? "text-[var(--fenix-orange)]" : "text-[var(--fenix-text)]"
                  }`}
                >
                  {item.text}
                </Link>
              ))}
              <button
                onClick={() => { router.push("/manuscrit"); setIsOpen(false); }}
                className="h-[48px] w-[275px] px-5 rounded-lg bg-[var(--fenix-blue)] flex items-center justify-center gap-2 cursor-pointer transition-all hover:bg-[var(--fenix-blue-dark)]"
              >
                <Image src={BOOK_ICON_SRC} alt="" width={24} height={24} />
                <span className="text-[15px] text-white font-semibold">Soumettre un manuscrit</span>
              </button>
            </nav>
          )}
        </div>
      </div>

      {/* <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} /> */}
    </>
  );
};

export default Navbar;
