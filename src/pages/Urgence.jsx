import React from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import { Phone, MapPin, Calendar, CheckCircle, Clock, AlertTriangle, Asterisk, Plus, Zap, HeartCrack, Info, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';

const Urgence = () => {
  const urgencyLinks = [
    { name: 'Accueil', path: '/' },
    { 
      name: 'Nos Soins', 
      path: '#', 
      dropdown: [
        'Implants Dentaires',
        'Esthétique & Sourire',
        'Soins des Gencives',
        'Dentiste Enfant',
        'Orthodontie'
      ] 
    },
    { name: 'Urgence', path: '/urgence' },
    { name: 'L\'Équipe', path: '/equipe' },
    { name: 'Blog', path: '/blog' },
    { name: 'Tarifs', path: '/tarifs' },
    { name: 'Contact', path: '/contact' },
  ];

  const emergencyBanner = (
    <div className="bg-secondary text-on-secondary py-2 text-center label-sm uppercase tracking-wider">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-2">
        <Asterisk className="w-3 h-3 animate-pulse" />
        <span>Urgence Dentaire Lyon — Appelez Maintenant: <a href="tel:0478685555" className="hover:underline">04 78 68 55 55</a></span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <Navbar topBanner={emergencyBanner} customLinks={urgencyLinks} />

      <main className="pt-24 lg:pt-32">
        {/* Section 1: Hero */}
        <section className="bg-surface-container-low py-16 lg:py-24 text-center border-b border-outline-variant">
          <div className="max-w-4xl mx-auto px-4">
            <p className="label-sm text-on-surface-variant uppercase tracking-widest mb-6">
              En cas d'urgence dentaire à Lyon (69003)
            </p>
            <h1 className="headline-xl text-primary mb-6">Urgences Dentaires Lyon 3</h1>
            <p className="body-lg text-on-surface-variant mb-10 max-w-3xl mx-auto">
              Notre cabinet accepte les urgences dentaires. Contactez-nous immédiatement ou présentez-vous directement au cabinet pour une prise en charge rapide et professionnelle.
            </p>
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-secondary-fixed text-on-secondary-fixed label-sm border border-secondary/10 shadow-sm">
              <Plus className="w-5 h-5 bg-secondary text-on-secondary rounded-sm p-0.5" />
              Prise en charge prioritaire des douleurs aiguës
            </div>
          </div>
        </section>

        {/* Section 2: 3 Action Cards */}
        <section className="py-16 bg-white relative -mt-12 lg:-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1: Phone */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-surface-container-lowest p-8 rounded-lg border border-outline-variant shadow-lg surface-shadow flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center mb-6 shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                  <Phone className="w-8 h-8" />
                </div>
                <p className="label-sm text-on-surface-variant uppercase mb-2">Appelez-nous</p>
                <a href="tel:0478685555" className="text-2xl lg:text-3xl font-black text-secondary mb-4 hover:scale-105 transition-transform inline-block tracking-tight">
                  04 78 68 55 55
                </a>
                <p className="label-sm text-on-surface-variant font-medium leading-relaxed opacity-70">
                  Ligne directe réservée aux urgences dentaires.
                </p>
              </motion.div>

              {/* Card 2: Map */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-surface-container-lowest p-8 rounded-lg border border-outline-variant shadow-lg surface-shadow flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center mb-6 shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                  <MapPin className="w-8 h-8" />
                </div>
                <p className="label-sm text-on-surface-variant uppercase mb-2">Venez directement</p>
                <p className="headline-md text-primary mb-4">
                  158 Avenue de Saxe, 69003 Lyon
                </p>
                <p className="label-sm text-on-surface-variant font-medium leading-relaxed opacity-70">
                  Accueil sans rendez-vous selon disponibilité.
                </p>
              </motion.div>

              {/* Card 3: Calendar */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-surface-container-lowest p-8 rounded-lg border border-outline-variant shadow-lg surface-shadow flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center mb-6 shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                  <Calendar className="w-8 h-8" />
                </div>
                <p className="label-sm text-on-surface-variant uppercase mb-2">Réservez en ligne</p>
                <Link to="/rendez-vous" className="w-full bg-primary text-on-primary py-4 rounded-md font-bold hover:bg-primary-container transition-all mb-4 label-sm inline-block">
                  Prendre RDV
                </Link>
                <p className="label-sm text-on-surface-variant font-medium leading-relaxed opacity-70">
                  Disponible 24h/24 via notre portail.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Section 3: Steps */}
        <section className="py-24 bg-surface-container-lowest overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 text-center">
            <h2 className="headline-lg text-primary mb-20">Procédure d'urgence : Que faire ?</h2>
            <div className="relative">
              {/* Connecting Line */}
              <div className="absolute top-8 left-0 w-full h-0.5 bg-outline-variant hidden md:block"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-surface-container-lowest border-2 border-primary flex items-center justify-center headline-md text-primary mb-6 relative z-10 transition-transform hover:scale-110">1</div>
                  <h3 className="headline-sm text-primary mb-2 font-bold">Appelez-nous</h3>
                  <p className="body-md text-on-surface-variant max-w-[200px] opacity-70">Contactez notre accueil dès l'apparition des symptômes.</p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-surface-container-lowest border-2 border-primary flex items-center justify-center headline-md text-primary mb-6 relative z-10 transition-transform hover:scale-110">2</div>
                  <h3 className="headline-sm text-primary mb-2 font-bold">Décrivez votre douleur</h3>
                  <p className="body-md text-on-surface-variant max-w-[200px] opacity-70">Notre équipe évalue le degré d'urgence par téléphone.</p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center headline-md text-on-primary mb-6 relative z-10 transition-transform hover:scale-110">3</div>
                  <h3 className="headline-sm text-primary mb-2 font-bold">Venez au cabinet</h3>
                  <p className="body-md text-on-surface-variant max-w-[200px] opacity-70">Présentez-vous à l'horaire convenu pour vos soins.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Hours + Emergency Types */}
        <section className="py-24 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-outline-variant grid grid-cols-1 lg:grid-cols-12">
              {/* Left Column: Hours */}
              <div className="lg:col-span-5 p-12 lg:p-16 border-b lg:border-b-0 lg:border-r border-outline-variant">
                <div className="flex items-center gap-3 mb-10">
                  <div className="w-10 h-10 rounded-md bg-primary/5 text-primary flex items-center justify-center">
                    <Clock className="w-6 h-6" />
                  </div>
                  <h2 className="headline-md text-primary">Horaires d'ouverture</h2>
                </div>
                <div className="space-y-6 mb-12">
                  <div className="flex justify-between items-center body-md text-on-surface-variant">
                    <span className="font-medium">Lun – Ven</span>
                    <span className="font-bold text-on-surface">09:00 – 19:00</span>
                  </div>
                  <div className="flex justify-between items-center body-md text-on-surface-variant">
                    <span className="font-medium">Samedi</span>
                    <span className="font-bold text-on-surface">Sur RDV</span>
                  </div>
                </div>
                <div className="bg-error-container/30 p-6 rounded-lg border border-error/10">
                  <div className="flex items-start gap-4 mb-3">
                    <AlertTriangle className="w-6 h-6 text-secondary shrink-0" />
                    <div>
                      <p className="font-bold text-secondary leading-tight mb-2">Dimanches et jours fériés : service de garde disponible.</p>
                      <p className="label-sm text-secondary/80 leading-relaxed italic">
                        Contactez le 15 ou le service de garde de l'ordre des chirurgiens-dentistes de Lyon.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Emergencies */}
              <div className="lg:col-span-7 p-12 lg:p-16 bg-surface-container-lowest">
                <h3 className="label-sm text-on-surface-variant uppercase tracking-widest mb-10">Urgences dentaires fréquentes</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-y-12">
                  <div className="flex gap-4 group">
                    <div className="w-10 h-10 rounded-md bg-secondary/5 text-secondary flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <Zap className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-black text-primary text-sm mb-1 leading-tight tracking-tight uppercase">Rage de dents</p>
                      <p className="label-sm text-on-surface-variant leading-relaxed opacity-70">Douleur intense, pulsatile, empêchant le sommeil.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 group">
                    <div className="w-10 h-10 rounded-md bg-tertiary-container/20 text-tertiary flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <HeartCrack className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-black text-primary text-sm mb-1 leading-tight tracking-tight uppercase">Dent cassée</p>
                      <p className="label-sm text-on-surface-variant leading-relaxed opacity-70">Fracture suite à un choc ou mastication.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 group">
                    <div className="w-10 h-10 rounded-md bg-secondary-fixed text-secondary flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <ShieldAlert className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-black text-primary text-sm mb-1 leading-tight tracking-tight uppercase">Abcès</p>
                      <p className="label-sm text-on-surface-variant leading-relaxed opacity-70">Gonflement de la gencive ou de la joue.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 group">
                    <div className="w-10 h-10 rounded-md bg-primary-fixed text-primary flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <Asterisk className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-black text-primary text-sm mb-1 leading-tight tracking-tight uppercase">Dent perdue</p>
                      <p className="label-sm text-on-surface-variant leading-relaxed opacity-70">Expulsion complète d'une dent (Avulsion).</p>
                    </div>
                  </div>
                  <div className="flex gap-4 group">
                    <div className="w-10 h-10 rounded-md bg-secondary/5 text-secondary flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <Plus className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-black text-primary text-sm mb-1 leading-tight tracking-tight uppercase">Saignement</p>
                      <p className="label-sm text-on-surface-variant leading-relaxed opacity-70">Hémorragie post-extraction qui ne s'arrête pas.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 group">
                    <div className="w-10 h-10 rounded-md bg-surface-container-high text-on-surface-variant flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <ShieldAlert className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-black text-primary text-sm mb-1 leading-tight tracking-tight uppercase">Traumatisme</p>
                      <p className="label-sm text-on-surface-variant leading-relaxed opacity-70">Choc violent ayant déplacé la dentition.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Map + Location */}
        <section className="py-24 bg-surface-container-lowest overflow-hidden border-t border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-surface rounded-xl p-12 lg:p-20 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center border border-outline-variant">
              <div className="relative">
                <div className="text-[120px] lg:text-[180px] font-black leading-none text-surface-container-highest select-none tracking-tighter opacity-30">
                  PLAN <span className="block -mt-10 lg:-mt-16">3 DE</span> <span className="block -mt-10 lg:-mt-16">LYON</span>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                   <div className="w-20 h-20 rounded-full bg-surface-container-lowest shadow-2xl flex items-center justify-center relative border border-outline-variant">
                      <MapPin className="w-10 h-10 text-secondary fill-secondary/10" />
                      <div className="absolute inset-0 rounded-full border-4 border-secondary/10 animate-ping"></div>
                   </div>
                </div>
              </div>
              <div>
                <h2 className="headline-lg text-primary mb-12">Nous trouver</h2>
                <div className="space-y-10">
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-md bg-surface-container-lowest surface-shadow flex items-center justify-center text-primary shrink-0 transition-transform hover:scale-110">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-black text-primary mb-1 uppercase tracking-tight">Adresse</p>
                      <p className="body-md text-on-surface-variant font-medium">
                        158 Avenue de Saxe / 69003 Lyon
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-md bg-surface-container-lowest surface-shadow flex items-center justify-center text-primary shrink-0 transition-transform hover:scale-110">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-black text-primary mb-1 uppercase tracking-tight">Transports</p>
                      <p className="body-md text-on-surface-variant font-medium">
                        Métro B : Arrêt Place Guichard / Tram T1 : Arrêt Saxe – Préfecture
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-md bg-surface-container-lowest surface-shadow flex items-center justify-center text-primary shrink-0 transition-transform hover:scale-110">
                      <Info className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-black text-primary mb-1 uppercase tracking-tight">Informations</p>
                      <p className="body-md text-on-surface-variant font-medium">
                        Le cabinet est accessible aux personnes à mobilité réduite (PMR).
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer minimal={true} />
    </div>
  );
};

export default Urgence;
