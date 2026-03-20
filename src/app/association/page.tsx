// 'use client'
import Newsletter from "../components/newsletter"
import MainLayout from "../components/partials/mainlayout"
import OjectifAssoSection from "../components/sections/objectif"
import ActivityAssoSection from "./ActivityAssoSection"
// import OjectifAssoSection from "../components/sections/objectif"
import Concours from "./concours"
import DreamAssoSection from "./dreamAssoSection"
import HeaderSection from "./headerSection"
import History from "./history"
import New from "./new"
import QuestionOrProject from "./questionorproject"



export const metadata = {
  title: 'Communauté Aliv – Lecteurs et auteurs réunis par l’amour du livre',
  description: 'Rejoignez la communauté Aliv à Douala. Un espace d’échanges entre auteurs, lecteurs et passionnés du livre au Cameroun.',
  keywords: ['auteurs', 'écrivains', 'biographies', 'littérature'],
  openGraph: {
    title: 'Communauté Aliv – Lecteurs et auteurs réunis par l’amour du livre',
    description: 'Rejoignez la communauté Aliv à Douala. Un espace d’échanges entre auteurs, lecteurs et passionnés du livre au Cameroun.',
    images: ['/images/authors-og.jpg'],
  }
}

const page: React.FC = () => {
    return (
        <div className="w-full h-full bg_orange">
            <MainLayout>
               <div>
                <HeaderSection/>
                <History/>
                <OjectifAssoSection/>
                <ActivityAssoSection/>
                <QuestionOrProject/> 
                <New/>  
            <DreamAssoSection/>
                <Newsletter/> 
               </div>
            </MainLayout>
        </div>
    )
}

export default page