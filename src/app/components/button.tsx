import React from 'react';
import Image from 'next/image'
import Link from 'next/link';

// On change l'héritage : on utilise les attributs d'un lien (Anchor) 
// car ton composant rend un <Link> (balise <a>)
interface CustomButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
    buttonText: string;
    backgroundColor: string;
    borderColor: string;
    textColor?: string;
    hoverBgColor?: string;
    hoverTextColor?: string;
    Icon?: React.ElementType;
    className?: string;
    lien?: string;
}

const CustomButton: React.FC<CustomButtonProps> = ({
    buttonText,
    backgroundColor,
    borderColor,
    textColor = 'text-white', 
    hoverBgColor = '', 
    hoverTextColor = '', 
    Icon,
    lien = "#", // Valeur par défaut pour éviter l'erreur sur href
    className = '',
    ...rest 
}) => {

    const buttonClasses = `
        ${backgroundColor}
        ${borderColor}
        ${textColor}
        ${hoverBgColor}
        ${hoverTextColor}
        flex items-center justify-center 
        gap-3
        cursor-pointer
        px-[20px] py-[12px] 
        border-2 
        rounded-xl 
        font-semibold 
        lg:text-[16px] 
        text-[12px]
        font-400
        transition duration-300 ease-in-out 
        ${className} 
    `.replace(/\s+/g, ' ').trim();

    return (
        <Link
            href={lien}
            className={buttonClasses}
            // On s'assure que rest ne contient que des props compatibles avec <a>
            {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)} 
        >
            {buttonText}
            <Image
                src="/assets/iconleft.png"
                width={20} // Augmenté car 5px est minuscule
                height={20}
                alt="Icône flèche"
                className="w-5 h-5 ml-2" 
            />
        </Link>
    );
};

export default CustomButton;