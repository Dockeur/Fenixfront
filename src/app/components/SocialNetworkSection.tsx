import React from 'react'
import social2 from "../images/social2.png"
import social3 from "../images/social3.png"
import { FaInstagram } from 'react-icons/fa'
import Link from 'next/link'
import Image from 'next/image'

const SocialNetwork: React.FC = () => {
  return (
    <div className="w-full h-full py-10 flex justify-center mx-auto">
      <div className='container flex flex-col   '>
        <div className='flex flex-col gap-20'>
          <h2 className='text-[40px] font-bold text-center'
            data-aos="zoom-in" // Animation de zoom
          >Réseaux sociaux</h2>
          <div className='flex   justify-between '>
            <a href="https://web.facebook.com/profile.php?id=61584435946854" target="_blank" className='cursor-pointer flex flex-col items-center'
              data-aos="fade-down" // Animation de zoom
            >
               <Image
                src="/assets/social3.png"
                alt="Image de fond pour l'en-tête"
                width={40}
                height={40}
                className='w-[40px] h-[40px] lg:w-[60px] lg:h-[60px]' // S'assure que l'image couvre sans être déformée
              />
              {/* <img src={social3} alt="" className='w-[40px] h-[40px] lg:w-[60px] lg:h-[60px]' /> */}
              <p className='font-bold text-gray-500 '>Facebook</p>
            </a>
            <a href="https://www.instagram.com/editions_fenix4/profilecard/?igsh=MTgzMWR6YWxwOTA0Ng==" target='_blank' className='flex flex-col items-center cursor-pointer'
              data-aos="fade-down" // Animation de zoom
            >
              <FaInstagram className='w-[40px] h-[40px] lg:w-[60px] lg:h-[60px]' />
              {/* <img src={social1} alt="" className='w-[40px] h-[40px] lg:w-[60px] lg:h-[60px]' /> */}
              <p className='font-bold text-gray-500'>Instagram</p>
            </a>
            <Link href="" className='flex flex-col items-center cursor-pointer'
              data-aos="fade-down" // Animation de zoom
            >
              <Image
                src="/assets/social2.png"
                alt="Image de fond pour l'en-tête"
                width={40}
                height={40}
                className='w-[40px] h-[40px] lg:w-[60px] lg:h-[60px]' // S'assure que l'image couvre sans être déformée
              />
              {/* <img src={social2} alt="" className='w-[40px] h-[40px] lg:w-[60px] lg:h-[60px]' /> */}
              <p className='font-bold text-gray-500'>Linkeldin</p>
            </Link>

          </div>
        </div>
      </div>
    </div>
  )
}

export default SocialNetwork
