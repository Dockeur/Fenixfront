import HeadersecondComponent from "../components/HeadersecondComponent"
import MainLayout from "../components/partials/mainlayout"
import AllAuthor from "./allauthor"
import HeaderAuthor from "./headerAuthor"
import Link from "next/link" // 1. Importez Link

export const metadata = {
  title: 'Auteurs camerounais – Maison d’édition fénix à Douala au service des talents',
  description: 'Découvrez nos auteurs à Douala et au Cameroun. Des talents inspirants publiés par notre maison d’édition fénix africaine engagée.',
  keywords: ['auteurs', 'écrivains', 'biographies', 'littérature'],
  openGraph: {
    title: 'Nos Auteurs',
    description: 'Découvrez tous nos auteurs',
   
  }
}

const page: React.FC = () => {
    return (
        <div className="bg_orange">
            <MainLayout>
                <div className="w-full h-auto ">
                     <HeadersecondComponent title='Découvrez
                nos auteurs' />
                    <AllAuthor />
                    <div className="w-full h-auto bg-white">
                        <div className="w-full h-auto container flex flex-col items-center justify-center gap-8 py-20">
                            <h2 className="md:text-[40px] text-[30px] font-bold text-center lg:h-[112px]">
                                Souhaiterais-tu partager ton livre avec nous pour devenir aussi auteur chez nous ?
                            </h2>
                            
                            {/* 2. Utilisez Link pour la redirection vers /manuscrit */}
                            <Link href="/manuscrit" className="block w-full md:w-auto">
                                <button className="font-bold text-white md:w-[364px] h-[52px] p-[15px] rounded-[5px] bg_gray cursor-pointer text-[13px] md:text-[16px] transition-opacity hover:opacity-90">
                                    OUI JE VEUX PARTAGER MON LIVRE
                                </button>
                            </Link>

                        </div>
                    </div>
                </div>
            </MainLayout>
        </div>
    )
}

export default page;