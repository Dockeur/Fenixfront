'use client';

import React, { useEffect } from 'react'


interface headersecondProps {
    title: string;        
}

const HeadersecondComponent:React.FC <headersecondProps> = ({ title}) => {
    useEffect(() => {
        window.scrollTo(0, 0); // Fait défiler vers le haut de la page
    }, []); 
  return (
    <div className='h-auto w-full bg-yellow-100  pt-28 lg:mt-0 lg:pt-40 flex justify-center mx-auto'>
                    <div className='w-full md:h-[228px] h-[120px] flex items-center container '>
                        <div className='w-[351px] '>

                            <h1 className='font-bold text-[40px] '  data-aos="fade-right">
                               {title}
                            </h1>
                        </div>
                    </div>
                </div>
  )
}

export default HeadersecondComponent