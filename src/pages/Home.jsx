import React from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import { Calendar, Plus, MapPin, CheckCircle, Star, Phone, Mail, Facebook, Instagram, Linkedin, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        {/* Section 1: Hero */}
        <section className="relative bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center min-h-[600px] py-12 lg:py-0">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="z-10"
              >
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed label-sm uppercase tracking-wider mb-6">
                  Expertise Saxe · Lyon 3
                </div>
                <h1 className="headline-xl text-primary mb-6">
                  Votre Sourire,<br />Notre Priorité
                </h1>
                <p className="body-lg text-on-surface-variant mb-8 max-w-xl leading-relaxed">
                  Situé au cœur du 3ème arrondissement, notre centre allie technologies de pointe et approche humaine pour une santé dentaire d'exception.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <Link to="/rendez-vous" className="bg-primary text-on-primary px-8 py-4 rounded-md font-bold flex items-center justify-center gap-2 hover:bg-primary-container transition-all shadow-lg hover:shadow-xl">
                    <Calendar className="w-5 h-5" />
                    Prendre Rendez-vous
                  </Link>
                  <button className="bg-secondary text-on-secondary px-8 py-4 rounded-md font-bold flex items-center justify-center gap-2 hover:bg-secondary-container transition-all shadow-lg hover:shadow-xl animate-pulse">
                    <Plus className="w-5 h-5" />
                    Urgence Dentaire
                  </button>
                </div>
                <div className="flex items-center gap-2 text-on-surface-variant font-medium label-sm">
                  <MapPin className="w-5 h-5 text-primary" />
                  15A Avenue de Saxe, 69003 Lyon
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="mt-12 lg:mt-0 h-[400px] lg:h-[600px] relative rounded-2xl overflow-hidden shadow-2xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200"
                  alt="Intérieur moderne du centre dentaire à Lyon 3"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Section 2: Trust Bar */}
        <section className="bg-surface-container-lowest py-8 border-y border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-center gap-4 justify-center md:justify-start">
                <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-primary">20+ ans d'expérience</p>
                  <p className="label-sm text-on-surface-variant">Expertise clinique reconnue</p>
                </div>
              </div>
              <div className="flex items-center gap-4 justify-center">
                <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-primary">Patients bienvenus CMU</p>
                  <p className="label-sm text-on-surface-variant">Soins accessibles à tous</p>
                </div>
              </div>
              <div className="flex items-center gap-4 justify-center md:justify-end text-right">
                <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-primary">Urgences acceptées</p>
                  <p className="label-sm text-on-surface-variant">Prise en charge prioritaire</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Services */}
        <section className="py-24 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
            <p className="label-sm text-on-surface-variant uppercase tracking-widest mb-4">NOS EXPERTISES</p>
            <h2 className="headline-lg text-primary mb-4">Services Dentaires Complets</h2>
            <div className="w-16 h-1 bg-primary mx-auto opacity-20"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Implants', desc: 'Remplacement durable des dents manquantes avec des matériaux biocompatibles de haute qualité.', icon: '🦷', path: '/soins/implants-dentaires' },
              { title: 'Esthétique', desc: 'Blanchiment, facettes et alignement pour retrouver l\'éclat de votre sourire naturel.', icon: '✨', path: '/soins/esthétique-&-sourire' },
              { title: 'Urgence', desc: 'Rendez-vous prioritaires pour soulager vos douleurs aiguës dans la journée même.', icon: '🚑', accent: true, path: '/urgence' },
              { title: 'Gencives', desc: 'Traitement des parodontites et soins d\'hygiène pour préserver vos tissus de soutien.', icon: '🛡️', path: '/soins/soins-des-gencives' },
              { title: 'Enfant', desc: 'Pédodontie adaptée pour rassurer les plus jeunes et assurer une croissance saine.', icon: '👶', path: '/soins/dentiste-enfant' },
              { title: 'Orthodontie', desc: 'Correction de l\'alignement dentaire pour enfants et adultes avec des méthodes discrètes.', icon: '😬', path: '/soins/orthodontie' },
            ].map((service, idx) => (
              <motion.div
                key={idx}
                className={`p-8 rounded-lg border surface-shadow-hover bg-surface-container-lowest ${service.accent ? 'border-error/20' : 'border-outline-variant'}`}
              >
                <div className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl mb-6 ${service.accent ? 'bg-error-container/30' : 'bg-primary/5'}`}>
                  {service.icon}
                </div>
                <h3 className="headline-md text-primary mb-4">{service.title}</h3>
                <p className="body-md text-on-surface-variant mb-6">
                  {service.desc}
                </p>
                <Link to={service.path} className={`label-sm flex items-center gap-2 group transition-colors ${service.accent ? 'text-secondary hover:text-secondary-container' : 'text-primary hover:text-primary-container'}`}>
                  {service.accent ? 'Appeler maintenant' : 'En savoir plus'}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Section 4: Team */}
        <section className="py-24 bg-gray-50 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
              <div className="relative mb-12 lg:mb-0">
                <div className="rounded-3xl overflow-hidden shadow-2xl skew-y-2 lg:skew-y-0">
                  <img
                    src="https://images.unsplash.com/photo-1559839734-2b71cf739999?auto=format&fit=crop&q=80&w=1000"
                    alt="Notre équipe médicale au centre dentaire"
                    className="w-full h-[500px] object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary rounded-full border-8 border-white hidden lg:block"></div>
              </div>
              <div>
                <p className="label-sm text-on-surface-variant uppercase tracking-widest mb-4">UNE ÉQUIPE D'EXCELLENCE</p>
                <h2 className="headline-lg text-primary mb-8 leading-tight">
                  Votre Confort est au Cœur de Notre Pratique
                </h2>
                <p className="body-md text-on-surface-variant mb-6">
                  Le Centre Dentaire Lyon 3 Saxe regroupe des praticiens passionnés, experts dans leurs domaines respectifs, unis par une vision commune : l'excellence clinique.
                </p>
                <p className="body-md text-on-surface-variant mb-10">
                  Nous utilisons les dernières innovations technologiques, comme la radiologie 3D et la CFAO, pour garantir des diagnostics d'une précision absolue et des traitements mini-invasifs.
                </p>
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <p className="text-4xl font-bold text-primary mb-2">6</p>
                    <p className="label-sm text-on-surface-variant uppercase tracking-wider">Praticiens Experts</p>
                  </div>
                  <div>
                    <p className="text-4xl font-bold text-primary mb-2">12k+</p>
                    <p className="label-sm text-on-surface-variant uppercase tracking-wider">Patients suivis</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Booking */}
        <section className="py-24 bg-primary text-on-primary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
              <div className="mb-12 lg:mb-0">
                <h2 className="headline-lg text-on-primary mb-6">Prenez Rendez-vous en Ligne</h2>
                <p className="body-lg text-on-primary/80 mb-10">
                  Simple, rapide et disponible 24h/24. Choisissez votre praticien et votre créneau en quelques clics.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-on-primary/10 flex items-center justify-center border border-on-primary/20">
                      <CheckCircle className="w-4 h-4 text-on-primary" />
                    </div>
                    <span className="body-md font-medium">Confirmation instantanée par SMS</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-on-primary/10 flex items-center justify-center border border-on-primary/20">
                      <CheckCircle className="w-4 h-4 text-on-primary" />
                    </div>
                    <span className="body-md font-medium">Rappel de rendez-vous 2h avant</span>
                  </li>
                </ul>
              </div>
              <div className="bg-surface-container-lowest rounded-xl p-8 lg:p-10 shadow-2xl text-on-surface">
                <form className="space-y-6">
                  <div>
                    <label className="label-sm text-on-surface-variant block mb-2">Spécialité / Motif</label>
                    <select className="w-full px-4 py-3 rounded-md border border-outline-variant focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none bg-surface-container-low">
                      <option>Bilan Dentaire</option>
                      <option>Urgence Douleur</option>
                      <option>Détartrage</option>
                      <option>Consultation Orthodontique</option>
                      <option>Consultation Implant</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label-sm text-on-surface-variant block mb-2">Nom</label>
                      <input type="text" placeholder="Dupont" className="w-full px-4 py-3 rounded-md border border-outline-variant focus:ring-2 focus:ring-primary outline-none transition-all bg-surface-container-low" />
                    </div>
                    <div>
                      <label className="label-sm text-on-surface-variant block mb-2">Prénom</label>
                      <input type="text" placeholder="Jean" className="w-full px-4 py-3 rounded-md border border-outline-variant focus:ring-2 focus:ring-primary outline-none transition-all bg-surface-container-low" />
                    </div>
                  </div>
                  <div>
                    <label className="label-sm text-on-surface-variant block mb-2">Téléphone</label>
                    <input type="tel" placeholder="06 00 00 00 00" className="w-full px-4 py-3 rounded-md border border-outline-variant focus:ring-2 focus:ring-primary outline-none transition-all bg-surface-container-low" />
                  </div>
                  <button type="button" className="w-full bg-primary text-on-primary py-4 rounded-md font-bold hover:bg-primary-container transition-all shadow-lg active:scale-[0.98]">
                    Voir les Disponibilités
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Reviews */}
        <section className="py-24 bg-surface-container-lowest">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
            <h2 className="headline-lg text-primary mb-4 text-primary">Vos Avis Nous Sont Précieux</h2>
            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
            </div>
            <p className="body-md text-on-surface-variant font-medium">4.9/5 sur Google Business</p>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Sophie R.', text: "Une équipe à l'écoute et très professionnelle. Le cabinet est ultra-moderne et rassurant pour les personnes anxieuses comme moi." },
              { name: 'Marc L.', text: "Prise en charge en urgence un vendredi soir. Efficacité redoutable et douleur disparue immédiatement. Merci encore !" },
              { name: 'David K.', text: "Mes implants ont été posés il y a 2 ans, aucun souci. Le suivi est impeccable et le prix est justifié par la qualité du service." },
            ].map((review, idx) => (
              <div key={idx} className="p-8 bg-surface-container rounded-lg border border-outline-variant hover:shadow-lg transition-shadow italic">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="body-md text-on-surface-variant mb-6 leading-relaxed">"{review.text}"</p>
                <p className="text-primary font-bold not-italic">— {review.name}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 7: Map + Info */}
        <section id="localisation" className="py-24 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-start">
              <div className="h-[450px] rounded-lg overflow-hidden shadow-xl mb-12 lg:mb-0 border-4 border-surface-container-lowest">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2783.5936450371343!2d4.8458925!3d45.7592881!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47f4ea6626f8ed8b%3A0xe5a363715dfc37f0!2s15%20Av.%20de%20Saxe%2C%2069006%20Lyon!5e0!3m2!1sfr!2sfr!4v1714210000000!5m2!1sfr!2sfr"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localisation du Centre Dentaire Lyon 3 Saxe"
                ></iframe>
              </div>
              <div>
                <h2 className="headline-lg text-primary mb-12">Informations Pratiques</h2>
                <div className="space-y-12">
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-md bg-surface-container-lowest surface-shadow flex items-center justify-center text-primary shrink-0">
                      <Calendar className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="headline-md mb-4 font-bold">Horaires d'Ouverture</h3>
                      <div className="grid grid-cols-2 gap-y-2 body-md text-on-surface-variant">
                        <span>Lundi – Vendredi</span>
                        <span className="font-medium text-on-surface">09:00 – 19:00</span>
                        <span>Samedi</span>
                        <span className="font-medium text-on-surface">09:00 – 13:00</span>
                        <span>Dimanche</span>
                        <span className="font-bold text-secondary">Fermé</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-md bg-surface-container-lowest surface-shadow flex items-center justify-center text-primary shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="headline-md mb-4 font-bold">Accès & Parking</h3>
                      <p className="body-md text-on-surface-variant mb-2">
                        🚇 <span className="font-medium text-on-surface">Métro B</span> · Place Guichard / Saxe-Gambetta
                      </p>
                      <p className="body-md text-on-surface-variant">
                        🅿️ <span className="font-medium text-on-surface">Parking LPA Saxe</span> à 50 mètres
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
