"use client";
import Image from "next/image";
import { useRouter } from 'next/navigation';
import MainLayout from "./components/partials/mainlayout";
import Header from "./components/HeaderSection";
import Filter from "./components/FilterSection";
import Typebook from "./components/TypebookSection";
import Question from "./components/sections/question";
import SocialNetwork from "./components/SocialNetworkSection";

export default function HomeClient() {
  const router = useRouter();

  return (
    <MainLayout>
      <Header />
      <Filter />
      <Typebook />

      <div className='w-full md:h-[576px] h-[300px] relative'>
        <Image
          src="/assets/young.png"
          alt="Rejoignez la communauté Fenix Book"
          priority
          fill
          className="object-cover"
        />
        <div className='w-full h-full absolute flex justify-center mx-auto'>
          <div className='w-full h-full flex items-center container'>
            <div
              className='lg:w-[500px] w-full h-auto bg-white/70 backdrop-blur-md lg:p-10 p-6 rounded-2xl shadow-2xl flex flex-col items-center gap-6'
              data-aos="zoom-in"
            >
              <h2 className='lg:text-[33px] text-[22px] font-black text-[var(--fenix-text)] leading-tight text-center'>
                Rejoignez une communauté de passionnés et d'experts !
              </h2>
              <div className='w-full flex items-end md:mt-0 mt-3'>
                <button
                  onClick={() => router.push('/association')}
                  className='flex items-center justify-center text-[13px] lg:text-[15px] text-white w-full h-[50px] px-[12px] py-[10px] rounded-xl bg-[var(--fenix-orange)] hover:bg-[#e66e00] transition-all duration-300 font-bold shadow-lg hover:shadow-xl active:scale-95'
                  data-aos="zoom-in"
                  data-aos-anchor-placement="top-bottom"
                >
                  DÉCOUVRIR NOTRE ASSOCIATION
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Question />
      <SocialNetwork />
    </MainLayout>
  );
}
