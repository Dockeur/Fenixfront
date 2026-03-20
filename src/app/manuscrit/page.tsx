"use client"

import React, { useEffect } from 'react'

import book1 from "../images/book3.png"
import MainLayout from '../components/partials/mainlayout';

const page: React.FC = () => {


    useEffect(() => {
        window.scrollTo(0, 0); // Fait défiler vers le haut de la page
    }, []); //
    
    const handleClick = () => {
        const input = document.getElementById('ficheInput') as HTMLInputElement;
        if (input) {
            input.click();
        }
    };

    const handleClick1 = () => {
        const input = document.getElementById('ficheInput1') as HTMLInputElement;
        if (input) {
            input.click();
        }
    };

    return (

        <>
   
             <div className="bg_orange">
            <MainLayout>
                <div className="w-full h-auto  md:pt-20 pt-4  ">
           
             <div className='w-full md:h-[313px] h-[350px] mt-2 md:pt-36 lg:pt-0 pt-24  bg-blue-500 bg_gray'>
             <div className='w-full container flex  items-center justify-between '>
                    <div className='h-full w-full flex  items-center justify-between mx-auto '>

                        <div className='w-[680px] flex flex-col justify-center md:mt-28 '>
                            <h1 className='lg:text-[40px] text-[30px] text-white font-bold'>Soumettez votre manuscrit</h1>
                            <p className='text-[13px] text-white'>Envoyez-nous votre livre pour une analyse approfondie par notre équipe éditoriale. Que vous soyez un auteur émergent ou confirmé, nous examinons chaque œuvre avec attention pour vous offrir les meilleures opportunités de publication.</p>
                        </div>
                        <div className='transform rotate-[30deg]  hidden lg:block '>
                            {/* <img src={book1} alt="devenir auteur" className='h-[226.33px] w-[159px] mt-10' /> */}
                        </div>

                    </div>
                </div>
             </div>

               
                <div className='w-full h-auto flex   bg-white justify-center border-b-[2px] border-gray-500 border-opacity-50 '>
                    <div className='pt-10   container'>
                        <span className='border-b-2 border-yellow-600'>Candidature</span>
                    </div>
                </div>
               

                <form className='py-10 w-full bg-white'
                action="https://getform.io/f/bejjkxna" method="POST" 
                encType="multipart/form-data" 
                >
                    <div className=' border-gray-500 container py-10 w-full mx-auto'>
                        <p className='text-[16px] font-bold graycolor'>Vos données</p>
                        <p className='text-[13px]'>Parlez-nous de vous</p>
                    </div>
                    <div className='w-full h-auto flex flex-row container mx-auto'>
                        <div className='lg:w-1/2 flex flex-col gap-5'>
                            <div className='flex flex-col gap-5'>
                                <label htmlFor="" className='graycolor font-bold'>Nom complet <span className='text-red-600'>*</span></label>
                                <input type="text" 
                                name='name'
                                className='h-[59px] w-full rounded-[5px] border px-3  border-gray-600 outline-none'
                                    placeholder='Votre nom complet'
                                />
                            </div>
                            <div className='flex flex-col gap-5'>
                                <label htmlFor="" className='graycolor font-bold'>Adresse e-mail  <span className='text-red-600'>*</span></label>
                                <input type="text" 
                                name='email'
                                className='h-[59px] w-full rounded-[5px] border px-3 border-gray-600 outline-none'
                                    placeholder='Votre adresse e-mail'
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className='flex flex-col gap-5'>
                                    <label htmlFor="" className='graycolor font-bold'>Numéro de téléphone  <span className='text-red-600'>*</span></label>
                                    <input
                                        placeholder='Cameroun'
                                        name='conutry'
                                        type="text" className='h-[59px] w-full rounded-[5px] border px-3  border-gray-600 outline-none' />
                                </div>
                                <div className='flex flex-col justify-end'>
                                    <label htmlFor="" className='graycolor font-bold'>  <span className='text-red-600'></span></label>
                                    <input
                                        placeholder='+237'
                                        name='phone'
                                        type="text" className='h-[59px] w-full rounded-[5px] border px-3 border-gray-600 outline-none' />
                                </div>
                            </div>

                        </div>
                        <div className='lg:w-1/2'>
                        </div>
                    </div>
                    <div className='container py-10 flex flex-col mx-auto'>
                        <div className='border border-gray-600  border-opacity-50'>

                        </div>
                        <div className='border-t-1 border-gray-500 py-10 w-full'>
                            <p className='text-[16px] font-bold graycolor'>Questions</p>
                            <p className='text-[13px]'>Merci de compléter les questions additionnelles</p>
                        </div>
                        <div>
                            <p className='text-[16px] font-bold graycolor'>Avez-vous déjà publié un ouvrage ? </p>
                            <div >
                                <div className='flex flex-row gap-4 items-center mt-5'>
                                    <input id='oui' name='oui' value="oui" type="radio" className='w-[15px] h-[15px]' />
                                    <label htmlFor="oui">Oui</label>
                                    <input id='non' name="oui" type="radio" value="non" className='w-[15px] h-[15px]' />
                                    <label htmlFor="non">Non</label>
                                </div>
                            </div>
                        </div>
                        <div className='w-full h-auto flex lg:flex-row mt-8 '>
                            <div className='lg:w-1/2 w-full flex flex-col gap-10'>
                                <div className='flex w-full flex-col gap-5'>
                                    <label htmlFor="" className='graycolor font-bold'>CV <span className='text-red-600'></span></label>
                                    <div id='fiche1' className="h-[123px] border relative flex justify-center items-center cursor-pointer" onClick={handleClick}>
                                        <input type="file" 
                                        name='cv'
                                        id='ficheInput' className='absolute h-full w-full rounded-[5px] border px-3 border-gray-600 opacity-0 cursor-pointer' />
                                        <label htmlFor='ficheInput' className='absolute w-full h-full flex items-center justify-center text-center font-bold'>
                                             (pdf)
                                        </label>
                                        <p className='absolute w-full h-full flex items-center justify-center text-center text-[13px] mt-8'>
                                            Importez ou faites glisser ou déposez votre fichier ici 
                                        </p>
                                    </div>
                                </div>
                                <div className='flex flex-col gap-5'>
                                    <label htmlFor="" className='graycolor font-bold'>Whatsapp  <span className='text-red-600'></span></label>
                                    <input 
                                    placeholder='Whatsapp ...'
                                    name='whatsapp'
                                    type="text" className='h-[59px] w-full rounded-[5px] border px-3 border-gray-600 outline-none' />
                                </div>
                                <div className='flex flex-col gap-5'>
                                    <label htmlFor="" className='graycolor font-bold'>Linkedln  <span className='text-red-600'></span></label>
                                    <input 
                                    placeholder='Linkedln ...'
                                    name='linkeldin'
                                    type="text" className='h-[59px] w-full rounded-[5px] border px-3 border-gray-600 outline-none' />
                                </div>

                                <div className='flex flex-col gap-5'>
                                    <label htmlFor="" className='graycolor font-bold'>Facebook  <span className='text-red-600'></span></label>
                                    <input
                                    placeholder='Facebook ...'
                                    name='facebook'
                                    type="text" className='h-[59px] w-full rounded-[5px] border px-3 border-gray-600 outline-none' />
                                </div>

                                <div className='flex flex-col gap-5'>
                                    <label htmlFor="" className='graycolor font-bold'>Téléverser votre manuscrit <span className='text-red-600'>*</span></label>
                                    <div id='fiche1' className="h-[123px] border relative flex justify-center items-center cursor-pointer" onClick={handleClick1}>
                                        <input type="file"
                                        name='livre'
                                        id='ficheInput1' className='absolute h-full w-full rounded-[5px] border px-3 border-gray-600 opacity-0 cursor-pointer' />
                                        <label htmlFor='ficheInput1' className='absolute w-full h-full flex items-center justify-center text-center font-bold'>
                                            (pdf)
                                        </label>
                                        <p className='absolute w-full h-full flex items-center justify-center text-center text-[13px] mt-8'>
                                            Importez ou faites glisser ou déposez votre fichier ici 
                                        </p>
                                    </div>
                                </div>

                                <div className='flex flex-col gap-5'>
                                    <label htmlFor="" className='graycolor font-bold'>Pourquoi souhaitez-vous rejoindre Fénix ?  <span className='text-red-600'></span></label>
                                    <textarea
                                    placeholder='Une description ...'
                                    
                                    name="description" id="" className=' p-4 h-[182px] w-full rounded-[5px] border px-3 border-gray-600 outline-none'></textarea>
                                </div>


                            </div>
                            <div className='lg:w-1/2'>
                            </div>
                        </div>
                    </div>
                    <div className='w-full flex justify-center py-10'>
                        <button type='submit' className='w-[208px] h-[52px] px-[70px] py-[15px] rounded-[5px] text-[16px] font-bold text-white bg_gray'>Envoyer</button>
                    </div>
                </form>
                  </div>
            </MainLayout>
              </div>
        </>
    )
}

export default page