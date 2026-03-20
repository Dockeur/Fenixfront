interface parametre {
    border: string,
    bg: string,
    textColor: string,
    title: string,
    img: string,
    description: string,
}

import Image from 'next/image'


const CommunityCard: React.FC<parametre> = ({ border, bg, textColor,title,img , description}) => {
    return (
        <div  className={`h-[280px] border ${border} ${bg} ${textColor}  rounded-[10px] flex flex-col items-center justify-between shadow-sm p-10`}>
            <Image
                src={`/assets/${img}`}
                width={50}
                height={50}
                alt="Image de fond pour l'en-tête"
                className="w-[50] h-[50]  mr-2"
            />
            <p className='text-[16px] font-bold  text-center'>{title}</p>
            <p className='text-[13px] font-[400] text-center'>{description}</p>
        </div>
    );
}

export default CommunityCard