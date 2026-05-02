import React from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import { 
  Cpu, 
  Shield, 
  Heart, 
  Play, 
  MapPin, 
  Clock, 
  Train, 
  CircleParking as ParkingCircle, 
  Calendar, 
  Phone,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'motion/react';

const Cabinet = () => {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Navbar />

      <main className="pt-24 lg:pt-32">
        {/* Section 1: Hero */}
        <section className="bg-surface-container-low py-12 lg:py-24 text-center border-b border-outline-variant">
          <div className="max-w-4xl mx-auto px-4">
            <motion.h2 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="headline-xl text-primary mb-6"
            >
              Visitez Notre Cabinet
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="body-lg text-on-surface-variant max-w-2xl mx-auto"
            >
              Un environnement moderne, propre et rassurant pour tous vos soins dentaires. Notre espace a été conçu pour allier excellence technique et confort absolu.
            </motion.p>
          </div>
        </section>

        {/* Section 2: Photo Gallery */}
        <section className="bg-surface-container-lowest py-12 lg:py-20 border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {/* Row 1 */}
              <div className="h-64 md:h-80 col-span-2 md:col-span-1 bg-surface-container-high rounded-md overflow-hidden shadow-md group border border-outline-variant">
                <img 
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800" 
                  alt="Zone de réception moderne avec éclairage chaleureux et bureau en bois" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="h-48 md:h-80 bg-surface-container-high rounded-md overflow-hidden shadow-md group border border-outline-variant">
                <img 
                  src="https://images.unsplash.com/photo-1590105577767-e21a43a05952?auto=format&fit=crop&q=80&w=800" 
                  alt="Écran de contrôle dentaire montrant un scan 3D" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="h-48 md:h-80 bg-surface-container-high rounded-md overflow-hidden shadow-md group border border-outline-variant">
                <img 
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800" 
                  alt="Instruments dentaires et boîtiers de stérilisation bleus" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Row 2 */}
              <div className="h-48 md:h-80 bg-surface-container-high rounded-md overflow-hidden shadow-md group border border-outline-variant">
                <img 
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800" 
                  alt="Salle d'attente avec fauteuils bleu canard près d'une fenêtre" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="h-48 md:h-80 bg-surface-container-high rounded-md overflow-hidden shadow-md group border border-outline-variant">
                <img 
                  src="https://images.unsplash.com/photo-1542382103-ba43e3612544?auto=format&fit=crop&q=80&w=800" 
                  alt="Fauteuil dentaire moderne dans une salle de soin avec éclairage zénithal" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="h-48 md:h-80 bg-surface-container-high rounded-md overflow-hidden shadow-md group border border-outline-variant">
                <img 
                  src="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=800" 
                  alt="Équipement de stérilisation et plateaux d'autoclave" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Features Alternating Layout */}
        <section className="py-20 lg:py-32 bg-surface-container-lowest">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 lg:space-y-40">
            
            {/* Feature 1: Équipements de pointe */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="rounded-lg overflow-hidden shadow-2xl bg-primary-container group border border-outline-variant">
                <img 
                  src="https://images.unsplash.com/photo-1590105577767-e21a43a05952?auto=format&fit=crop&q=80&w=1000" 
                  alt="Écran affichant un scan dentaire 3D haute précision" 
                  className="w-full h-[400px] object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Cpu className="w-6 h-6 text-primary" />
                  <span className="label-sm text-primary uppercase tracking-widest font-bold">Équipements de pointe</span>
                </div>
                <h3 className="headline-md text-primary mb-6 font-bold uppercase tracking-tight">Technologies de Précision</h3>
                <p className="body-lg text-on-surface-variant mb-10 leading-relaxed opacity-80">
                  Nous investissons continuellement dans les dernières technologies numériques pour garantir des diagnostics précis et des traitements moins invasifs. De la radiographie 3D aux empreintes optiques.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3 text-primary font-black uppercase tracking-tight label-sm">
                    <CheckCircle2 className="w-5 h-5 text-secondary" />
                    Scanner 3D & Panoramique
                  </li>
                  <li className="flex items-center gap-3 text-primary font-black uppercase tracking-tight label-sm">
                    <CheckCircle2 className="w-5 h-5 text-secondary" />
                    Laser dentaire de précision
                  </li>
                </ul>
              </div>
            </div>

            {/* Feature 2: Hygiène irréprochable */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="order-2 lg:order-1">
                <div className="flex items-center gap-3 mb-6">
                  <Shield className="w-6 h-6 text-primary" />
                  <span className="label-sm text-primary uppercase tracking-widest font-bold">Hygiène irréprochable</span>
                </div>
                <h3 className="headline-md text-primary mb-6 font-bold uppercase tracking-tight">Sécurité Clinique Maximale</h3>
                <p className="body-lg text-on-surface-variant mb-10 leading-relaxed opacity-80">
                  La sécurité de nos patients est notre priorité absolue. Notre chaîne de stérilisation respecte les normes hospitalières les plus strictes pour assurer une protection totale.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3 text-primary font-black uppercase tracking-tight label-sm">
                    <CheckCircle2 className="w-5 h-5 text-secondary" />
                    Protocoles de désinfection stricts
                  </li>
                  <li className="flex items-center gap-3 text-primary font-black uppercase tracking-tight label-sm">
                    <CheckCircle2 className="w-5 h-5 text-secondary" />
                    Traçabilité complète du matériel
                  </li>
                </ul>
              </div>
              <div className="order-1 lg:order-2 rounded-lg overflow-hidden shadow-2xl bg-surface-container-high group border border-outline-variant">
                <img 
                  src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=1000" 
                  alt="Plateau chirurgical avec instruments dentaires sous éclairage opératoire" 
                  className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Feature 3: Un espace rassurant */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="rounded-lg overflow-hidden shadow-2xl bg-surface group border border-outline-variant">
                <img 
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1000" 
                  alt="Salle d'attente sereine avec décoration apaisante" 
                  className="w-full h-[400px] object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Heart className="w-6 h-6 text-primary" />
                  <span className="label-sm text-primary uppercase tracking-widest font-bold">Un espace rassurant</span>
                </div>
                <h3 className="headline-md text-primary mb-6 font-bold uppercase tracking-tight">Expérience Patient Sereine</h3>
                <p className="body-lg text-on-surface-variant mb-10 leading-relaxed opacity-80">
                  Nous avons pensé chaque detail pour réduire l'anxiété. L'ambiance sonore, les lumières tamisées et notre accueil chaleureux vous permettront de vivre vos soins en toute sérénité.
                </p>
                <button className="px-8 py-3 rounded-md border-2 border-primary text-primary font-bold hover:bg-primary hover:text-on-primary transition-all label-sm">
                  Détails du Centre
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Virtual Tour */}
        <section className="relative w-full h-[500px] bg-primary overflow-hidden group cursor-pointer border-y border-outline-variant">
          <img 
            src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=2000" 
            alt="Couloir de la clinique avec vue sur les salles de soins modernes" 
            className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-primary/40 flex flex-col items-center justify-center text-on-primary text-center p-4 backdrop-blur-[2px] group-hover:backdrop-blur-none transition-all duration-700">
            <motion.div 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-24 h-24 rounded-full bg-surface-container-lowest text-primary flex items-center justify-center mb-8 shadow-2xl transition-all border border-outline-variant"
            >
              <Play className="w-10 h-10 fill-primary translate-x-1" />
            </motion.div>
            <h3 className="headline-xl mb-4 tracking-tighter text-on-primary">Visitez le cabinet en 360°</h3>
            <p className="text-on-primary/80 body-lg max-w-xl mx-auto font-medium opacity-90">
              Plongez en immersion dans nos locaux sans quitter votre domicile.
            </p>
          </div>
        </section>

        {/* Section 5: Map + Info */}
        <section className="py-24 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-surface-container-lowest rounded-lg border border-outline-variant shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-2">
              <div className="h-[400px] lg:h-full relative overflow-hidden group">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2783.5936450371343!2d4.8458925!3d45.7592881!2m3!1f0!2f0!3f0!3m2!i1024!2i768!4f13.1!3m3!1m2!1s0x47f4ea6626f8ed8b%3A0xe5a363715dfc37f0!2s15%20Av.%20de%20Saxe%2C%2069006%20Lyon!5e0!3m2!1sfr!2sfr!4v1714210000000!5m2!1sfr!2sfr"
                  className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700 opacity-90 hover:opacity-100" 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Plan d'accès au cabinet"
                ></iframe>
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
                  <button className="bg-primary text-on-primary px-6 py-2 rounded-full label-sm flex items-center gap-2 shadow-xl hover:scale-105 transition-transform font-bold uppercase tracking-tight">
                    <MapPin className="w-4 h-4" />
                    Nous trouver
                  </button>
                </div>
              </div>
              <div className="p-12 lg:p-20">
                <h2 className="headline-lg text-primary mb-12 uppercase tracking-tight">Nous Situer</h2>
                <div className="flex items-center gap-3 headline-md text-primary mb-12 font-bold tracking-tight">
                  <MapPin className="w-6 h-6 text-primary" />
                  12A Avenue de Saxe, 69003 Lyon
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <Clock className="w-5 h-5 text-outline" />
                      <h4 className="label-sm text-on-surface-variant uppercase tracking-widest font-black">HORAIRES</h4>
                    </div>
                    <ul className="space-y-4 body-md text-on-surface-variant font-medium">
                      <li className="flex justify-between border-b border-outline-variant pb-2">
                        <span>Lun – Ven</span>
                        <span className="text-primary font-black uppercase">8:30 – 19:30</span>
                      </li>
                      <li className="flex justify-between border-b border-outline-variant pb-2">
                        <span>Samedi</span>
                        <span className="text-primary font-black uppercase">9:00 – 13:00</span>
                      </li>
                      <li className="flex justify-between">
                        <span>Dimanche</span>
                        <span className="text-secondary font-black uppercase">Urgences</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <Train className="w-5 h-5 text-outline" />
                      <h4 className="label-sm text-on-surface-variant uppercase tracking-widest font-black">ACCÈS</h4>
                    </div>
                    <ul className="space-y-4 body-md text-on-surface-variant font-medium">
                      <li className="flex items-center gap-3">
                        <div className="w-6 h-6 bg-primary-fixed text-primary rounded flex items-center justify-center label-sm font-black">B</div>
                        Métro B · Place Guichard
                      </li>
                      <li className="flex items-center gap-3">
                        <div className="w-6 h-6 bg-tertiary-container text-tertiary rounded flex items-center justify-center label-sm font-black">D</div>
                        Métro D · Saxe-Gambetta
                      </li>
                      <li className="flex items-center gap-3">
                        <ParkingCircle className="w-6 h-6 text-outline" />
                        Parking LPA Saxe
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Bottom CTA Bar */}
        <section className="bg-primary py-12 lg:py-20 border-t border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-12 text-center lg:text-left">
              <div>
                <h2 className="headline-lg text-on-primary mb-4 tracking-tight">
                  Prenez rendez-vous avec notre équipe.
                </h2>
                <p className="body-lg text-on-primary/70 font-medium italic">
                  Votre santé dentaire mérite l'excellence clinique.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-6">
                <Link to="/rendez-vous" className="bg-surface-container-lowest text-primary px-10 py-4 rounded-md font-bold flex items-center gap-2 hover:bg-on-primary-fixed-variant transition-all shadow-xl label-sm">
                  <Calendar className="w-5 h-5" />
                  Prendre RDV
                </Link>
                <button className="border-2 border-on-primary/30 text-on-primary px-10 py-4 rounded-md font-bold hover:bg-on-primary/10 transition-all label-sm">
                  Nous contacter
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer minimal={true} />
    </div>
  );
};

export default Cabinet;
