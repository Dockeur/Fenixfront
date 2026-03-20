
import Image from 'next/image'

const Footer: React.FC = () => {

 
    const company = [
        {
            id: 1,
            text: "Nos livres",
            url: "/livre"
        },
        {
            id: 2,
            text: "Actualités",
            url: "/new"
        },
        {
            id: 3,
            text: "Nos auteurs",
            url: "/author"
        },
        {
            id: 4,
            text: "Contact",
            url: "/contact"
        },
    ]
    const resouce = [
        {
            id: 1,
            text: "Formation",
            url: ""
        },
        {
            id: 2,
            text: "book",
            url: ""
        },
        {
            id: 3,
            text: "Webinaire",
            url: ""
        },
      
    ]
    const social = [
        {
            id: 1,
            text: "Facebook",
            url: "https://web.facebook.com/profile.php?id=61584435946854"
        },
        {
            id: 2,
            text: "Instagram",
            url: "https://www.instagram.com/editions_fenix4/profilecard/?igsh=MTgzMWR6YWxwOTA0Ng=="
        },
        {
            id: 3,
            text: "Linkedin",
            url: ""
        },
      
    ]



    return (
        <div className="w-full lg:h-[480px] bg_gray">
            <div className="w-full lg:h-[90%]  container py-10">
                <div className="w-full h-[50%]  border-b-[0.1px] border-white/50 grid lg:grid-cols-4 md:grid-cols-3  grid-cols-1 md:gap-0 gap-4 lg:pb-0 pb-4 text-white">
                    <div className=" h-full text-[13px] flex flex-col  pr-10 gap-5  ">
                        <Image
                            src="/assets/logo.png"
                            alt="Image de fond pour l'en-tête"
                            width={100}
                            height={100}
                            className="object-cover" // S'assure que l'image couvre sans être déformée
                        />
                        {/* <p className="font-[400] text-[11px] text-white/80">La maison d’édition qui apprend, évolue et réussit ensemble.</p> */}

                        <div>

                        </div>
                    </div>
                    <div className=" h-full text-[13px] flex flex-col  pr-10 gap-5  ">
                        <p className="font-bold">ENTREPRISE</p>
                        <ul className='flex  flex-col gap-2 text-white/80 text-[11px]'>
                            {
                                company.map(link => (
                                    <li key={link.id} className='text-[13px] font-[400] cursor-pointer'>
                                        <a href={link.url}>{link.text}</a>
                                    </li>
                                ))

                            }
                        </ul>
                    </div>
                    <div className=" h-full text-[13px] flex flex-col  pr-10 gap-5  ">
                        <p className="font-bold">RESSOURCE</p>
                        <ul className='flex  flex-col gap-2 text-white/80 text-[11px]'>
                            {
                                resouce.map(link => (
                                    <li key={link.id} className='text-[13px] font-[400] cursor-pointer'>
                                        <a href=''>{link.text}</a>
                                    </li>
                                ))

                            }
                        </ul>
                    </div>
                    <div className=" h-full text-[13px] flex flex-col  pr-10 gap-5  ">
                        <p className="font-bold">SOCIAL</p>
                              <ul className='flex  flex-col gap-2 text-white/80 text-[11px]'>
                        {
                            social.map(link => (
                                <li key={link.id} className='text-[13px] font-[400] cursor-pointer'>
                                    <a href=''>{link.text}</a>
                                </li>
                            ))
                          
                        }
                    </ul>
                    </div>
                </div>
                <div className="w-full h-[40%] text-white  border-b border-white/50 grid lg:grid-cols-4 md:grid-cols-3  grid-cols-1 md:gap-0 gap-4 lg:pb-0 pb-4 lg:pt-0 pt-4 text-white">
                    <div className=" h-full text-[13px] flex flex-col justify-center pr-10 gap-5  ">
                        <p className="font-bold">Entrons en contact</p>
                        <p className="font-[400] text-white/80">Nous sommes disponible avec
                            ces cordonnées</p>
                    </div>
                    <div className=" h-full text-[13px] flex flex-col justify-center pr-10 gap-5">
                        <p className="font-[400] text-white/80">Numéro d’assistance</p>
                        <p className="font-bold">+237 697 62 17 31 /+237 657 01 60 09/ +1 (917) 609-6750</p>

                    </div>
                    <div className=" h-full text-[13px] flex flex-col justify-center pr-10 gap-5">
                        <p className="font-[400] text-white/80">Email</p>
                        <p className="font-bold">fenixeditions1@gmail.com</p>

                    </div>
                    <div className=" h-full text-[13px] flex flex-col justify-center pr-10 gap-5">
                        <p className="font-[400] text-white/80">Localication</p>
                        <p className="font-bold">Akwa-Derrière Hila Hôtel, Douala-Cameroun</p>

                    </div>

                </div>
                {/* <div className="w-full h-[10%] flex md:flex-row flex-col justify-between text-[11px] text-white font-bold items-center">
                    <div>Mon programme 2025 | tous droits reservés</div>
                    <div className='flex md:gap-6 gap-2'>
                        <span>Conditions de confidentialié</span>
                        <span>Protection des données</span>
                    </div>
                </div> */}
            </div>
            <div className="w-full h-[10%] bg-white text-[10px] flex text-center items-center justify-center text-medium font-[500]">
                <span>Solution développée par MAC INNOV AFRICA l’agence digitale</span>
            </div>
        </div>
    )
}

export default Footer;