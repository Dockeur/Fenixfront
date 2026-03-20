import Image from 'next/image'
import { FaArrowRight } from 'react-icons/fa'

const Foundation: React.FC = () => {


     const collect = [
        {
            id: 1,
            description: "A- La collection « Enfance et jeunesse » regroupe les livres de tous bords, pour enfants, adolescents et jeunes qui disent en général l’univers psychologique de cette cible et surtout l’univers culturel de ceux qui écrivent."
        },
        {
            id: 2,
            description: "B- La collection « Imaginaires Pluriels » accueille des récits, des romans, des nouvelles, des recueils de poèmes, des bandes dessinées et toutes œuvres de fiction qui présenteraient un caractère assez original."
        },
        {
            id: 3,
            description: "C- La collection « Paroles libres » est réservée aux écrits sous forme de pensées, d'aphorismes, de mémoires, de correspondance, de témoignage, d'entretiens et d'essais littéraires.  "
        },
        {
            id: 4,
            description: "D- La collection « Droit et sciences politiques » s’ouvre à tous les ouvrages de droit et de science politique, de même qu'aux codes et autres documents législatifs, peu importe le domaine auquel ils se rapportent. "
        },
        {
            id: 5,
            description: "E- La collection « Homo academicus », qui s'inspire du titre de l'essai de Pierre Bourdieu, est dédié aux travaux universitaires comme les thèses remaniées,études, les actes de colloque, les articles de revue et les ouvrages collectifs, de très haute facture. "
        },
        {
            id: 6,
            description: "F- La collection « Sciences et culture » est ouverte aux problématiques transdisciplinaires sous-tendues par des enjeux technologiques, épistémologiques, écosophiques, éthiques, artistiques, anthropologiques et socioculturels. "
        },
    ]


    const valeur = [
  {
    id:1,
    text:" Professionnalisme"
  },
  {
    id:2,
    text:"Rigueur"
  },
  {
    id:3,
    text:"Objectivité"
  },
  {
    id:4,
    text:"Patience"
  },
  {
    id:5,
    text:"Efficacité"
  },
    ]

    const objectif = [
  {
    id:1,
    text:" Éditer les ouvrages présentant un réel intérêt du point de vue littéraire, scientifique et éthique "
  },
  {
    id:2,
    text:"Maîtriser les besoins des auteurs et produire des textes agréables à lire"
  },
  {
    id:3,
    text:"Toucher les lecteurs et lectrices dans les quatre coins du monde par un réseau de distribution fiable et efficace."
  },

    ]



    return (
        <div className="w-full h-auto bg-gray-200">
            {/* <div className="container py-20 flex lg:flex-row flex-col gap-16">
                <div className='md:w-[389px] h-[438px] relative'>
                    <Image
                        src="/assets/maison.png"
                        alt="Image de fond pour l'en-tête"
                        priority // Pour les images de l'en-tête, c'est souvent une bonne idée
                        fill // L'image prend 100% de la hauteur et de la largeur du parent relatif
                        className="object-cover" // S'assure que l'image couvre sans être déformée
                    />
                </div>
                <div className='flex flex-col gap-3 lg:w-[714px] text-[13px] pt-4'>
                    <p> <b>Mme Rosine Tchofo</b>  a toujours été fascinée par
                        les mots et les histoires, même bien avant de savoir qu’elle en ferait sa vie.
                        C’est cette passion pour la littérature qui l’a guidée tout au long de son parcours, des bancs de l’université en lettres modernes jusqu’aux bureaux de maisons d’édition renommées. Pendant plusieurs années, elle a travaillé dans <b> l’ombre, apprenant,
                            observant</b>, mais toujours avec ce rêve en tête : créer sa propre maison d’édition.</p>

                    <p>En <b>2017</b>, ce rêve est devenu réalité avec la naissance de <b> Finex</b>. Son ambition n’a jamais été
                        de faire de gros chiffres, mais de donner une chance aux auteurs d’exprimer leurs voix, parfois trop souvent oubliées dans un marché saturé. <b> Rosine Tchofo </b> a toujours cru en la diversité des talents, qu’il s’agisse d’auteurs confirmés ou de jeunes plumes qui n’attendent qu’une opportunité.
                        Elle est convaincue qu’une belle histoire mérite d’être lue, peu importe d’où elle vient.</p>
                </div>
            </div> */}

            <div className='w-full container flex lg:flex-row flex-col py-20 gap-20'>
                <div className='lg:w-[60%] flex flex-col gap-10 '>
                    <h2 className='md:text-[40px]  text-[30px] font-bold md:w-[564px]'>Histoire de la Création de la <span className='color_gray'>Maison d’Édition Fénix</span> </h2>
                    <div className='flex flex-col gap-6 text-[13px]'>
                        <p>
                            En 2020, compte tenu du besoin de plus en plus croissant d’écrire 
                                    et de lire qu’imposait le confinement en temps de Covid-19, les 
                                    écrivains de divers horizons qui déjà étaient liés par le projet d’écrire un ouvrage collectif sur la littérature elle-même en période 
                                     de crise sanitaire, ont eu l’idée de s’associer pour créer les 
                                     Éditions Fénix destinées à publier leurs œuvres. Une façon ironique 
                                     de répondre à la crise faucheuse de toute activité et de faire preuve 
                                     de résilience, mais surtout de réanimer la littérature qui, peut-on le
                                      croire, se sent comme étouffée par les bruits et les agitations 
                                      troublantes de notre époque en mode catastrophes. Les reportages
                                       médiatiques ont d’ailleurs démontré que l’une des activités qui 
                                       semblaient 
                                    avoir le vent en poupe à cette période pandémique était le livre.
                        </p>
                        <p>
                            Profitant de cette atmosphère de silence et de retrait qui 
                                    les prédisposait à une plus grande fertilité intellectuelle,
                                     ces auteurs originaires d’Afrique, des USA, d’Europe et d’Asie
                                      ont mis à contribution leurs savoir-faire et leurs talents pour écrire des ouvrages collectifs et organiser des concours littéraires 
                                    dont les sujets reflétaient le contexte sanitaire ambiant.
                            </p>
                        <p>La réponse a été explosive et le déclenchement du processus de 
                                        création d’une maison d’édition qui serait inaugurée par leurs écrits ne s’est plus fait 
                                        attendre. C’est ainsi qu’ont été publiés les premiers textes : <i>Nouvelles covidées, Vers covidés </i>
                                        et, un peu plus tard,<i> Correspondances d’écrivains et chroniques pandémiques et La Covid-19 dans 
                                        la littérature, les arts et autres discours</i>. Tous les autres auteurs et universitaires, qui se sont 
                                        associés à eux, ont été sans doute séduits par l’envergure
                                         du projet et la ligne éditoriale fédératrice, novatrice et quelque peu atypique de la maison.</p>
                    </div>
                </div>
                <div className='lg:w-[40%]  h-[446px] relative rounded-[10px]'>
                    <Image
                        src="/assets/hearderback.jpg"
                        alt="Image de fond pour l'en-tête"
                        priority // Pour les images de l'en-tête, c'est souvent une bonne idée
                        fill // L'image prend 100% de la hauteur et de la largeur du parent relatif
                        className="object-cover rounded-[10px]" // S'assure que l'image couvre sans être déformée
                    />
                </div>
            </div>






                    <div className='w-full h-auto pb-20 opacitybackcolor '>
                        <div className=' w-full container flex lg:flex-row flex-col mx-auto lg:gap-40 gap-10'>
                            <div className='lg:w-[50%] h-auto flex lg:flex-row flex-col gap-10'>

                                <div className='lg:w-full flex flex-col gap-5'>
                                    <h2 className='text-[33px] font-bold'
                                        data-aos="fade-up" data-aos-duration="1000"
                                    >
                                        Notre  <span className='graycolor'>mission</span>
                                    </h2>
                                    <p className='text-[13px]'
                                        data-aos="fade-right" data-aos-duration="1100"
                                    >Promouvoir le savoir-faire littéraire et académique pour 
                                    contribuer à l’émergence et la vulgarisation d’une philosophie 
                                     et d’une éthique de l’universel qui incluraient toutes les 
                                     diversités avec leurs spécificités. Les amoureux de la littérature
                                      bonne et de la recherche de haut vol trouveront dans nos
                                     ouvrages de quoi étancher leur soif et s’ouvrir au monde.
                                    </p>

                                </div>

                            </div>

                            <div className='lg:w-[50%]  w-full h-auto flex lg:flex-row flex-col gap-10'>

                                <div className='lg:w-full flex flex-col gap-5'>
                                    <h2 className='text-[33px] font-bold'
                                        data-aos="fade-up" data-aos-duration="1000"
                                    >
                                        Nos  <span className='graycolor'>objectifs</span>
                                    </h2>
                                    {
                                        objectif.map((item)=>{
                                            return(
                                                <p key={item.id} className='text-[13px] flex gap items-center gap-2'
                                                data-aos="fade-right" data-aos-duration="1100"
                                            >
                                                <span><FaArrowRight className='graycolor'/></span>
                                                <span>{item.text}</span>
                                            </p>
                                            )
                                        })
                                    }

                                </div>

                            </div>
                        </div>
                    </div>



                    <div className='w-full h-auto pb-20 opacitybackcolor '>
                        <div className=' w-full container flex lg:flex-row flex-col mx-auto lg:gap-40 gap-10'>
                            <div className='lg:w-[50%] h-auto flex lg:flex-row flex-col gap-10'>

                                <div className='lg:w-full flex flex-col gap-5'>
                                    <h2 className='text-[33px] font-bold'
                                        data-aos="fade-up" data-aos-duration="1000"
                                    >
                                        Nos  <span className='graycolor'>valeurs</span>
                                    </h2>
                                    {
                                        valeur.map((item)=>{
                                            return(
                                                <p key={item.id} className='text-[13px] flex gap items-center gap-2'
                                                data-aos="fade-right" data-aos-duration="1100"
                                            >
                                                <span><FaArrowRight className='graycolor'/></span>
                                                <span>{item.text}</span>
                                            </p>
                                            )
                                        })
                                    }
                                   
                                   

                                </div>

                            </div>

                            <div className='lg:w-[50%]  w-full h-auto flex lg:flex-row flex-col gap-10'>

                                <div className='lg:w-full flex flex-col gap-5'>
                                    <h2 className='text-[33px] font-bold'
                                        data-aos="fade-up" data-aos-duration="1000"
                                    >
                                        Nos  <span className='graycolor'>collections</span>
                                    </h2>
                                  {
                                    collect.map((item)=>{
                                        return(
                                            <p className='text-[13px]'
                                            data-aos="fade-right" data-aos-duration="1100"
                                        >
                                            {item.description}
                                        </p>
                                        )
                                    })
                                  }

                                </div>

                            </div>
                        </div>
                    </div>


        </div>
    )
}

export default Foundation