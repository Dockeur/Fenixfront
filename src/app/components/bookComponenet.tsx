import Image from 'next/image'
import Link from 'next/link';
import { getImageUrl } from './Url';

interface elts {
    id: number,
    img: string,
    title: string,
    niveau: string,
}

const BookComponent: React.FC<elts> = ({ niveau, title, img, id }) => {
    return (
        <Link 
            href={`/book/${id}`} 
            className="h-[684px] border border-gray-300 shadow-md cursor-pointer hover:shadow-xl transition-all duration-300 block"
            data-aos="zoom-in"
            data-aos-delay="500"
        >
            {/* Image du livre */}
            <div className="h-[75%] w-full relative overflow-hidden">
                <Image
                    src={getImageUrl('books', img)}
                    alt={`Couverture du livre ${title}`}
                    priority
                    fill
                    unoptimized
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
            </div>

            {/* Contenu du livre */}
            <div className="w-full h-[25%] flex flex-col justify-between p-5">
                <div className="flex flex-col gap-3">
                    {/* Badge de statut */}
                    <div className="bg-[#F2D873] h-[21px] w-[90px] rounded-full text-[11px] text-center flex items-center justify-center px-3 font-semibold">
                        {niveau}
                    </div>
                    
                    {/* Titre du livre */}
                    <p className="font-bold text-[16px] line-clamp-2 text-gray-900">
                        {title}
                    </p>
                </div>

                {/* Footer avec "Voir plus" et icône */}
                <div className="flex justify-between items-center mt-2">
                    {/* ✅ CORRECTION : span au lieu de Link */}
                    <span className="text-[13px] color_orange cursor-pointer font-medium hover:underline">
                        Voir plus
                    </span>
                    
                    {/* Icône flèche */}
                    <span className="h-[42px] w-[42px] bg_orange rounded-full flex items-center justify-center transition-transform hover:scale-110">
                        <Image
                            src="/assets/iconleft.png"
                            width={17}
                            height={13}
                            alt="Icône flèche"
                            className="w-[17.5px] h-[13.5px]"
                        />
                    </span>
                </div>
            </div>
        </Link>
    )
}

export default BookComponent