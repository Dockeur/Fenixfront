import Newsletter from "../components/newsletter"
import MainLayout from "../components/partials/mainlayout"
import Foundation from "./foundation"
import HeaderAbout from "./headerAbout"
import Team from "./team"

export const metadata = {
  title: 'Maison d’édition fénix à Douala – Qui sommes-nous ? | Édition Cameroun',
  description: 'Découvrez notre mission, nos valeurs et notre passion pour l’édition au Cameroun. Maison d’édition dédiée aux auteurs africains.',
  openGraph: {
    title: 'Maison d’édition fénix à Douala – Qui sommes-nous ? | Édition Cameroun',
    images: ['/images/about-og.jpg'],
  }
}

const page: React.FC = () => {
    return (
        <div className="bg_orange">
            <MainLayout>
                <div>
                    <HeaderAbout/>
                    <Foundation/>
                    <Team/>
                    <Newsletter/>   
                </div>
            </MainLayout>
        </div>
    )
}

export default page