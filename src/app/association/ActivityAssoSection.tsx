'use client'

import React from 'react'

import { 
  FaBook, 
  FaComments, 
  FaTv, 
  FaUsers, 
  FaCoffee, 
  FaCalendarWeek, 
  FaExchangeAlt, 
  FaTrophy, 
  FaSignature, 
  FaPencilAlt, 
  FaBuilding, 
  FaBookReader 
} from 'react-icons/fa'
import AssociationComponent from '../components/AssociationComponent'

const ActivityAssoSection = () => {
  const datas = [
    {
      id: 1,
      icon: <FaBook />,
      title: "Recenser et répertorier des éditeurs, des associations, des blogs littéraires ainsi que des libraires pour une synergie en faveur de la production, de la circulation et de la consommation du livre."
    },
    {
      id: 2,
      icon: <FaComments />,
      title: "Donner des conférences dans les établissements primaires, secondaires et universitaires"
    },
    {
      id: 3,
      icon: <FaTv />,
      title: "Organiser des passages dans des émissions littéraires"
    },
    {
      id: 4,
      icon: <FaUsers />,
      title: "Faire le lobbying auprès des pouvoirs publics et des structures privées"
    },
    {
      id: 5,
      icon: <FaCoffee />,
      title: "Développer des clubs de lecture en milieu scolaire."
    },
    {
      id: 6,
      icon: <FaTv />,
      title: "Organiser des passages dans des émissions littéraires."
    },
    {
      id: 7,
      icon: <FaCoffee />,
      title: "Créer et animer des cafés littéraires"
    },
    {
      id: 8,
      icon: <FaCalendarWeek />,
      title: "Organiser la semaine du livre et des concours littéraires"
    },
    {
      id: 9,
      icon: <FaExchangeAlt />,
      title: "Organiser des caravanes du livre (collecte et échange) : opération « Sauver le livre » par la lecture et le partage"
    },
    {
      id: 10,
      icon: <FaTrophy />,
      title: "Concours de lecture dans les établissements primaires, secondaires et universitaires"
    },
    {
      id: 11,
      icon: <FaSignature />,
      title: "Organiser des séances de dédicace dans les librairies et autres milieux artistiques et culturels"
    },
    {
      id: 12,
      icon: <FaPencilAlt />,
      title: "Organiser des ateliers d'écriture et des séances de coaching littéraire."
    },
    {
      id: 13,
      icon: <FaBuilding />,
      title: "Création des centres de lecture dans les zones reculées, dans les prisons, dans les orphelinats, etc."
    },
    {
      id: 14,
      icon: <FaBookReader />,
      title: "Création ou documentater des bibliothèques des établissements primaires et secondaires en zones rurales en particulier."
    },
  ]

  return (
    <div className='w-full h-auto bg-white'>
            <div className='w-full h-auto container py-20 flex flex-col mx-auto gap-20'>

                <AssociationComponent
                    title='Nos activités'
                    description="Activités de l'association"
                />
                <div className='w-full lg:h-auto  flex lg:flex-row flex-col gap-10 lg:gap-0'>
                    <div className=" h-full grid md:grid-cols-2 grid-cols-1 gap-5">
                        {
                            datas.map((item) => {
                                return (
                                    <div key={item.id} className='flex flex-row gap-5 items-center'
                                     data-aos="zoom-in"
                                      data-aos-duration="1000"
                                    >
                                        <div className='w-[52px] h-[45px] bg_orange flex justify-center items-center text-white'>
                                            {item.icon} 
                                        </div>
                                        <div className='text-[13px] lg:w-full w-[311px]'>
                                            {item.title}
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div>
                 
                </div>
            </div>
        </div>
  )
}

export default ActivityAssoSection