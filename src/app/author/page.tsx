import HeadersecondComponent from "../components/HeadersecondComponent"
import MainLayout from "../components/partials/mainlayout"
import AllAuthor from "./allauthor"
import Link from "next/link"

export const metadata = {
  title: 'Auteurs camerounais – Maison d\'édition fénix à Douala au service des talents',
  description: 'Découvrez nos auteurs à Douala et au Cameroun. Des talents inspirants publiés par notre maison d\'édition fénix africaine engagée.',
  keywords: ['auteurs', 'écrivains', 'biographies', 'littérature'],
  openGraph: {
    title: 'Nos Auteurs',
    description: 'Découvrez tous nos auteurs',
  }
}

const page: React.FC = () => {
    return (
        <div className="bg-[radial-gradient(circle_at_top,_#fffaf3_0%,_#f9fafb_35%,_#eef5f8_100%)]">
            <MainLayout>
                <HeadersecondComponent
                    title="Découvrez nos auteurs"
                    subtitle="Des talents inspirants au service de la littérature camerounaise et africaine."
                />
                <AllAuthor />
                <div className="w-full bg-white py-20">
                    <div className="container mx-auto flex flex-col items-center justify-center gap-8 px-4 text-center">
                        <div className="h-[3px] w-[77px] bg-[var(--fenix-orange)]" />
                        <h2 className="text-3xl font-black text-[var(--fenix-text)] md:text-4xl lg:max-w-[700px]">
                            Souhaites-tu partager ton livre avec nous ?
                        </h2>
                        <p className="max-w-xl text-sm text-[var(--fenix-muted)]">
                            Rejoignez notre communauté d&apos;auteurs et publiez votre œuvre avec l&apos;accompagnement de Fénix Book.
                        </p>
                        <Link href="/manuscrit">
                            <button className="rounded-xl bg-[var(--fenix-blue)] px-8 py-4 text-sm font-bold text-white transition-all hover:bg-[var(--fenix-blue-dark)] hover:shadow-lg active:scale-95">
                                Soumettre mon manuscrit
                            </button>
                        </Link>
                    </div>
                </div>
            </MainLayout>
        </div>
    )
}

export default page;
