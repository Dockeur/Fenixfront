import React from 'react'


interface wishesProps {
    title: string;     
    textbuton: string;     
    handleFunction: () => void;
}

const WishesComponent: React.FC <wishesProps> = ({ title, textbuton, handleFunction}) => {
    return (
        <div className='bg-white w-full'>
            <div className='container w-full py-20 flex flex-col items-center justify-center mx-auto gap-10'
                data-aos="fade-down" // Animation de zoom
            >
                <h2 className='text-[40px] font-bold text-center'>{title}</h2>
                <button onClick={handleFunction} className='cursor-pointer p-[15px] rounded-[5px] md:w-[260px] text-white font-bold bg_gray md:text-[16px] text-[13px] '>{textbuton}</button>
            </div>
        </div>
    )
}

export default WishesComponent