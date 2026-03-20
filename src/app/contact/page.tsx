
import MainLayout from "../components/partials/mainlayout";
import ContactClient from "./ContactForm";

export const metadata = {
  title: 'Contactez notre maison d’édition fénix à Douala – Cameroun',
  description: 'Besoin d’un éditeur pour publier votre livre au Cameroun ? Contactez notre maison d’édition fénix à Douala pour un accompagnement complet.',
  openGraph: {
    title: 'Contactez-nous',
  }
};

export default function ContactPage() {
  return (
    <div className="bg_orange">
      <MainLayout>
        <ContactClient />
      </MainLayout>
    </div>
  );
}