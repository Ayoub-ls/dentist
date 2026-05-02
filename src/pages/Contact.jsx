import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import { 
  Phone, 
  MapPin, 
  Mail, 
  Clock, 
  Train, 
  Bus, 
  CircleParking as ParkingCircle, 
  Asterisk, 
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Send
} from 'lucide-react';
import { motion } from 'motion/react';

const Contact = () => {
  // Form State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    subject: 'Prise de RDV',
    message: '',
    acceptedTerms: false
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = () => {
    if (!formData.acceptedTerms) {
      alert("Veuillez accepter la politique de confidentialité.");
      return;
    }
    console.log('Form Submitted:', formData);
    alert("Message envoyé avec succès ! Notre équipe vous répondra sous 24h.");
  };

  const currentDay = new Date().getDay(); // 0: Sun, 1: Mon, ..., 6: Sat

  const openingHours = [
    { day: 'Lundi', hours: '09:00 – 19:00', index: 1 },
    { day: 'Mardi', hours: '09:00 – 19:00', index: 2 },
    { day: 'Mercredi', hours: '09:00 – 19:00', index: 3 },
    { day: 'Jeudi', hours: '09:00 – 19:00', index: 4 },
    { day: 'Vendredi', hours: '09:00 – 19:00', index: 5 },
    { day: 'Samedi & Dimanche', hours: 'Fermé', index: 0, isRed: true },
  ];

  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Navbar />

      <main className="pt-24 lg:pt-32 pb-24 bg-surface">
        {/* Section 1: Hero */}
        <section className="bg-surface-container-low py-16 lg:py-24 text-center border-b border-outline-variant">
          <div className="max-w-4xl mx-auto px-4">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="headline-xl text-primary mb-6 tracking-tighter uppercase"
            >
              Contactez-Nous
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="body-lg text-on-surface-variant max-w-2xl mx-auto font-medium opacity-80"
            >
              Notre équipe d'experts vous répond dans les plus brefs délais pour toute demande de soins ou d'informations.
            </motion.p>
          </div>
        </section>

        {/* Section 2: 3 Contact Cards */}
        <section className="py-16 bg-surface-container-lowest border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1: Téléphone */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-surface-container-low p-8 rounded-md border border-outline-variant shadow-md flex flex-col items-center text-center group"
              >
                <div className="w-14 h-14 rounded-md bg-primary-container flex items-center justify-center text-primary mb-6 border border-outline-variant">
                  <Phone className="w-7 h-7 text-secondary" />
                </div>
                <p className="label-xs font-black text-outline uppercase tracking-widest mb-2">Service Patientèle</p>
                <a href="tel:0478685555" className="headline-md text-primary mb-2 hover:text-primary-container transition-colors uppercase tracking-tight">
                  04 78 68 55 55
                </a>
                <p className="label-xs text-on-surface-variant font-black mb-8 italic uppercase tracking-tighter">
                  Lundi-Vendredi 9h–19h
                </p>
                <a 
                  href="tel:0478685555"
                  className="w-full bg-primary text-on-primary py-4 rounded-md font-black hover:bg-primary-container transition-all flex items-center justify-center gap-2 label-sm uppercase tracking-widest shadow-lg"
                >
                  <Phone className="w-5 h-5 text-secondary" />
                  Appeler maintenant
                </a>
              </motion.div>

              {/* Card 2: Adresse */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-surface-container-low p-8 rounded-md border border-outline-variant shadow-md flex flex-col items-center text-center group"
              >
                <div className="w-14 h-14 rounded-md bg-primary-container flex items-center justify-center text-primary mb-6 border border-outline-variant">
                  <MapPin className="w-7 h-7 text-secondary" />
                </div>
                <p className="label-xs font-black text-outline uppercase tracking-widest mb-2">Localisation</p>
                <p className="headline-sm text-primary mb-2 uppercase tracking-tight">
                  53 avenue Maréchal de Saxe
                </p>
                <p className="label-xs text-on-surface-variant font-black mb-8 italic uppercase tracking-tighter">
                  69003 Lyon, Secteur Part-Dieu
                </p>
                <a 
                  href="https://maps.google.com/?q=53+avenue+Marechal+de+Saxe+Lyon" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full border-2 border-outline-variant text-primary py-4 rounded-md font-black hover:bg-surface-container-high transition-all flex items-center justify-center gap-2 label-sm uppercase tracking-widest shadow-sm"
                >
                  <ExternalLink className="w-5 h-5 text-secondary" />
                  Itinéraire Maps
                </a>
              </motion.div>

              {/* Card 3: Email */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-surface-container-low p-8 rounded-md border border-outline-variant shadow-md flex flex-col items-center text-center group"
              >
                <div className="w-14 h-14 rounded-md bg-primary-container flex items-center justify-center text-primary mb-6 border border-outline-variant">
                  <Mail className="w-7 h-7 text-secondary" />
                </div>
                <p className="label-xs font-black text-outline uppercase tracking-widest mb-2">Contact Direct</p>
                <a href="mailto:contact@centredentaire-lyon.fr" className="headline-sm text-primary mb-2 hover:text-primary-container transition-colors break-all uppercase tracking-tight">
                  contact@centredentaire-lyon.fr
                </a>
                <p className="label-xs text-on-surface-variant font-black mb-8 italic uppercase tracking-tighter">
                  Réponse clinique garantie sous 24h
                </p>
                <a 
                  href="mailto:contact@centredentaire-lyon.fr"
                  className="w-full border-2 border-outline-variant text-primary py-4 rounded-md font-black hover:bg-surface-container-high transition-all flex items-center justify-center gap-2 label-sm uppercase tracking-widest shadow-sm"
                >
                  <Mail className="w-5 h-5 text-secondary" />
                  Nous écrire
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Section 3: Contact Form + Map */}
        <section className="py-24 bg-surface">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
              {/* Form Column */}
              <div className="bg-surface-container-low p-8 lg:p-12 rounded-md border border-outline-variant shadow-xl">
                <h2 className="headline-md text-primary mb-10 uppercase tracking-tight">Formulaire de Contact</h2>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block label-xs font-black text-outline uppercase tracking-widest mb-2">Prénom</label>
                      <input 
                        type="text" 
                        name="firstName"
                        placeholder="Ex: Jean"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full px-5 py-4 rounded-md border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary transition-all label-sm font-medium italic"
                      />
                    </div>
                    <div>
                      <label className="block label-xs font-black text-outline uppercase tracking-widest mb-2">Nom de famille</label>
                      <input 
                        type="text" 
                        name="lastName"
                        placeholder="Ex: Dupont"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full px-5 py-4 rounded-md border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary transition-all label-sm font-medium italic"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block label-xs font-black text-outline uppercase tracking-widest mb-2">Téléphone</label>
                      <input 
                        type="tel" 
                        name="phone"
                        placeholder="04 78 ..."
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-5 py-4 rounded-md border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary transition-all label-sm font-medium italic"
                      />
                    </div>
                    <div>
                      <label className="block label-xs font-black text-outline uppercase tracking-widest mb-2">Courriel</label>
                      <input 
                        type="email" 
                        name="email"
                        placeholder="patient@clinique.fr"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-5 py-4 rounded-md border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary transition-all label-sm font-medium italic"
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <label className="block label-xs font-black text-outline uppercase tracking-widest mb-2">Motif de consultation</label>
                    <div className="relative">
                      <select 
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="w-full px-5 py-4 rounded-md border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary appearance-none transition-all pr-12 label-sm font-black uppercase tracking-tight"
                      >
                        <option>Prise de Rendez-vous</option>
                        <option>Consultation Spécialisée</option>
                        <option>Urgence Dentaire</option>
                        <option>Devis & Financement</option>
                        <option>Autre demande</option>
                      </select>
                      <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-outline pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block label-xs font-black text-outline uppercase tracking-widest mb-2">Votre message</label>
                    <textarea 
                      name="message"
                      placeholder="Comment pouvons-nous vous assister ?"
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-5 py-4 rounded-md border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary transition-all h-32 resize-none label-sm font-medium italic"
                    ></textarea>
                  </div>

                  <div className="flex items-start gap-3">
                    <input 
                      type="checkbox" 
                      name="acceptedTerms"
                      checked={formData.acceptedTerms}
                      onChange={handleInputChange}
                      className="mt-1 w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary"
                      id="terms"
                    />
                    <label htmlFor="terms" className="label-xs text-on-surface-variant font-black leading-relaxed uppercase tracking-tight">
                      J'accepte la politique de confidentialité et le traitement de mes données cliniques.
                    </label>
                  </div>

                  <button 
                    onClick={handleSubmit}
                    className="w-full bg-primary text-on-primary py-5 rounded-md font-black hover:bg-primary-container transition-all shadow-xl label-sm uppercase tracking-widest flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5 text-secondary" />
                    Soumettre la demande
                  </button>
                </div>
              </div>

              {/* Map Column */}
              <div className="relative rounded-md overflow-hidden shadow-2xl min-h-[500px] border border-outline-variant">
                <iframe 
                  src="https://maps.google.com/maps?q=53+avenue+Marechal+de+Saxe+69003+Lyon&output=embed" 
                  className="w-full h-full border-0 grayscale contrast-125"
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Plan d'accès"
                ></iframe>
                <div className="absolute bottom-6 left-6 right-6 lg:left-8 lg:right-8">
                  <div className="bg-surface-container-lowest p-6 rounded-md shadow-2xl border border-outline-variant flex items-center gap-6">
                    <div className="w-14 h-14 rounded-md bg-primary-container flex items-center justify-center shrink-0 border border-outline-variant text-primary">
                      <MapPin className="w-7 h-7 text-secondary" />
                    </div>
                    <div>
                      <p className="headline-sm text-primary mb-1 uppercase tracking-tight">Notre Cabinet</p>
                      <p className="label-sm text-on-surface-variant font-black leading-relaxed italic">53 avenue Maréchal de Saxe, 69003 Lyon</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Opening Hours + Emergency */}
        <section className="py-24 bg-surface-container-low border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <div className="bg-surface-container-lowest p-8 lg:p-12 rounded-md border border-outline-variant shadow-xl grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Hours Column */}
              <div>
                <div className="flex items-center gap-4 mb-12">
                  <Clock className="w-8 h-8 text-primary" />
                  <h2 className="headline-md text-primary uppercase tracking-tight font-black">Horaires Cliniques</h2>
                </div>
                <div className="space-y-6">
                  {openingHours.map((item, idx) => (
                    <div 
                      key={idx} 
                      className={`flex justify-between items-center py-3 ${idx !== openingHours.length - 1 ? 'border-b border-outline-variant' : ''}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`label-sm font-black uppercase tracking-widest ${item.isRed ? 'text-secondary' : 'text-primary'}`}>{item.day}</span>
                        {(item.index === currentDay && item.index !== 0) && (
                          <span className="bg-primary text-on-primary text-[8px] font-black px-2 py-0.5 rounded-sm uppercase tracking-widest border border-outline-variant">
                            OUVERT ACTUELLEMENT
                          </span>
                        )}
                      </div>
                      <span className={`label-sm font-bold uppercase tracking-widest ${item.isRed ? 'text-secondary' : 'text-primary'}`}>
                        {item.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Emergency Column */}
              <div className="bg-secondary/5 p-10 rounded-md border-l-8 border-secondary flex flex-col justify-center shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <Asterisk className="w-32 h-32 text-secondary rotate-12" />
                </div>
                <div className="mb-6">
                  <Asterisk className="w-10 h-10 text-secondary" />
                </div>
                <h3 className="headline-md text-secondary mb-6 uppercase tracking-tighter font-black">Protocole d'Urgence</h3>
                <p className="body-md text-on-surface-variant font-medium leading-relaxed mb-10 italic">
                  Si vous faites face à une urgence dentaire sévère en dehors de nos horaires d'ouverture, veuillez contacter immédiatement le service de garde ou composer le centre d'appel d'urgence (15).
                </p>
                <a 
                  href="tel:15"
                  className="w-fit bg-secondary text-on-secondary px-10 py-5 rounded-md font-black hover:bg-secondary-container transition-all shadow-xl flex items-center gap-3 active:scale-95 label-sm uppercase tracking-widest"
                >
                  <Phone className="w-6 h-6 fill-on-secondary text-secondary" />
                  Appeler le 15
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: How up get here */}
        <section className="py-24 bg-surface">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <h2 className="headline-lg text-primary text-center mb-16 uppercase tracking-tight">Accès & Mobilité</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              {/* Métro */}
              <div className="bg-surface-container-low p-10 rounded-md border border-outline-variant shadow-md flex flex-col items-center group transition-transform hover:-translate-y-2">
                <div className="w-16 h-16 rounded-md bg-primary-container flex items-center justify-center text-primary mb-8 border border-outline-variant">
                  <Train className="w-8 h-8 text-secondary" />
                </div>
                <p className="headline-sm text-primary mb-2 uppercase tracking-tight">Transport Métro</p>
                <p className="label-xs text-outline font-black mb-6 uppercase tracking-widest">Ligne D (Saxe-Gambetta)</p>
                <span className="bg-surface-container-lowest text-primary px-5 py-2 rounded-sm font-black text-[10px] uppercase tracking-widest border border-outline-variant shadow-sm">
                  3 min de marche
                </span>
              </div>

              {/* Bus */}
              <div className="bg-surface-container-low p-10 rounded-md border border-outline-variant shadow-md flex flex-col items-center group transition-transform hover:-translate-y-2">
                <div className="w-16 h-16 rounded-md bg-primary-container flex items-center justify-center text-primary mb-8 border border-outline-variant">
                  <Bus className="w-8 h-8 text-secondary" />
                </div>
                <p className="headline-sm text-primary mb-2 uppercase tracking-tight">Transport BUS</p>
                <p className="label-xs text-outline font-black mb-6 uppercase tracking-widest">Lignes C3, C14, 96 (Saxe-Bonnel)</p>
                <span className="bg-surface-container-lowest text-primary px-5 py-2 rounded-sm font-black text-[10px] uppercase tracking-widest border border-outline-variant shadow-sm">
                  Au pied du cabinet
                </span>
              </div>

              {/* Voiture */}
              <div className="bg-surface-container-low p-10 rounded-md border border-outline-variant shadow-md flex flex-col items-center group transition-transform hover:-translate-y-2">
                <div className="w-16 h-16 rounded-md bg-primary-container flex items-center justify-center text-primary mb-8 border border-outline-variant">
                  <ParkingCircle className="w-8 h-8 text-secondary" />
                </div>
                <p className="headline-sm text-primary mb-2 uppercase tracking-tight">Accès Véhicule</p>
                <p className="label-xs text-outline font-black mb-6 uppercase tracking-widest">Stationnement Zone Bleue</p>
                <span className="bg-surface-container-lowest text-primary px-5 py-2 rounded-sm font-black text-[10px] uppercase tracking-widest border border-outline-variant shadow-sm">
                  Parking Saxe-Gambetta
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Bottom CTA */}
        <section className="pt-24 px-4 lg:px-8 bg-surface-container-low">
          <div className="max-w-7xl mx-auto bg-primary rounded-lg py-16 px-8 text-center text-on-primary shadow-2xl relative overflow-hidden group border border-outline-variant">
            <div className="absolute inset-0 bg-secondary/5 group-hover:bg-secondary/10 transition-colors"></div>
            
            <h3 className="headline-lg mb-4 relative z-10 uppercase tracking-tighter">Planifiez votre visite dès aujourd'hui</h3>
            <p className="body-md text-on-primary/70 mb-12 font-medium relative z-10 italic max-w-2xl mx-auto">
              Réservez votre créneau clinique en quelques clics via notre plateforme sécurisée ou contactez directement le secrétariat.
            </p>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-10 relative z-10">
              <Link to="/rendez-vous" className="bg-secondary text-on-secondary px-10 py-4 rounded-md font-black hover:bg-secondary-container transition-all shadow-xl active:scale-95 label-sm uppercase tracking-widest inline-block">
                Prendre RDV en ligne
              </Link>
              <div className="flex items-center gap-4 group/call">
                <div className="w-14 h-14 rounded-full bg-on-primary/10 flex items-center justify-center group-hover/call:bg-on-primary/20 transition-all border border-on-primary/20">
                  <Phone className="w-7 h-7 text-on-secondary" />
                </div>
                <a href="tel:0478685555" className="headline-xl text-on-secondary hover:text-on-secondary transition-colors tracking-tight font-black uppercase">
                  04 78 68 55 55
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer minimal={true} />
    </div>
  );
};

export default Contact;
