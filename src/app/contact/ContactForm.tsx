"use client";

import React, { useEffect } from "react";
import { 
  FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaWhatsapp 
} from "react-icons/fa";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Newsletter from "../components/newsletter";
import { getCalApi } from "@calcom/embed-react";

const ContactClient = () => {
    
useEffect(() => {
        window.scrollTo(0, 0);
        
        (async function () {
            const cal = await getCalApi();
            
            cal("inline", {
                elementOrSelector: "#my-cal-inline",
                calLink: "dilane-docker-vlhpcp/projet",
                // Correction ici : layout doit être dans 'config'
                config: {
                    layout: "month_view" 
                }
            });

            cal("ui", {
                "theme": "light",
                "styles": {"branding": {"brandColor": "#f97316"}},
                "hideEventTypeDetails": false,
                // Layout peut aussi être spécifié ici pour l'UI globale
                "layout": "month_view"
            });
        })();
    }, []);

    const phoneNumber = '+237657016009';
    const emailAddress = 'fenixeditions1@gmail.com';

    const contactItems = [
        { id: 1, title: "+237 657 01 60 09", icon: <FaPhoneAlt />, link: `tel:${phoneNumber}` },
        { id: 2, title: emailAddress, icon: <FaEnvelope />, link: `mailto:${emailAddress}` },
        { id: 3, title: "WhatsApp", icon: <FaWhatsapp />, link: `https://wa.me/${phoneNumber}` },
        { id: 4, title: "Douala, Cameroun", icon: <FaMapMarkerAlt />, link: "#" },
    ];

    return (
        <div className="bg-gray-50 min-h-screen">
            <ToastContainer position="top-right" />
            
            <div className="container mx-auto px-4 py-20 lg:py-32 ">
                
                {/* EN-TÊTE ÉPURÉ */}
                <div className="max-w-4xl mx-auto text-center mb-12 mt-20">
                    <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 uppercase tracking-tight">
                        Parlons de votre projet
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Sélectionnez le jour et l'heure qui vous conviennent le mieux pour un entretien conseil avec notre équipe.
                    </p>
                    <div className="w-24 h-1.5 bg-orange-500 mx-auto mt-6 rounded-full"></div>
                </div>

                {/* BARRE DE CONTACT HORIZONTALE (Alternative à la colonne de gauche) */}
                <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                    {contactItems.map((item) => (
                        <a 
                            key={item.id}
                            href={item.link}
                            className="flex flex-col items-center justify-center p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-orange-500 transition-all group"
                        >
                            <div className="text-orange-500 text-xl mb-2 group-hover:scale-110 transition-transform">
                                {item.icon}
                            </div>
                            <span className="text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-widest text-center">
                                {item.title}
                            </span>
                        </a>
                    ))}
                </div>

                {/* CONTENEUR CALENDRIER PLEINE LARGEUR */}
                <div className="max-w-6xl mx-auto">
                    <div className="bg-white rounded-3xl border border-gray-200 shadow-2xl overflow-hidden min-h-[700px]">
                        <div 
                            style={{width:"100%", height:"100%", minHeight: "700px"}}
                            id="my-cal-inline"
                        >
                            {/* Cal.com injecté ici */}
                        </div>
                    </div>
                    
                    <div className="mt-8 flex items-center justify-center gap-2">
                        <span className="relative flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
                        </span>
                        <p className="text-sm text-gray-500 font-medium">
                            Confirmation immédiate après réservation
                        </p>
                    </div>
                </div>
            </div>

            <Newsletter />
        </div>
    );
};

export default ContactClient;