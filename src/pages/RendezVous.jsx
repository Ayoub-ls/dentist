import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  Calendar,
  CheckCircle2,
  MessageSquare,
  Lock,
  Hand,
  UserCircle,
  BadgeCheck,
  Headphones,
  Asterisk,
  Phone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

const RendezVous = () => {
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState({
    motif: null,
    praticien: null,
    date: null,
    time: null,
    patientInfo: { firstName: '', lastName: '', phone: '', email: '' }
  });

  const motifs = [
    { id: 'bilan', title: 'Bilan complet', duration: '30 min', icon: '🦷' },
    { id: 'urgence', title: 'Urgence dentaire', duration: '30 min', icon: '🚨' },
    { id: 'detartrage', title: 'Détartrage', duration: '45 min', icon: '✨' },
    { id: 'implant', title: 'Consultation Implant', duration: '60 min', icon: '🔩' },
    { id: 'esthetique', title: 'Consultation Esthétique', duration: '45 min', icon: '💎' },
  ];

  const praticiens = [
    { id: 'any', name: 'Pas de préférence', specialty: 'Tous soins', initial: '👨‍⚕️' },
    { id: 'dr_bernard', name: 'Dr. Antoine Bernard', specialty: 'Implantologie', initial: 'AB' },
    { id: 'dr_lefebvre', name: 'Dr. Sarah Lefebvre', specialty: 'Esthétique', initial: 'SL' },
    { id: 'dr_dubois', name: 'Dr. Marc Dubois', specialty: 'Orthodontie', initial: 'MD' },
  ];

  // Mock dates based on today's date context (simulated)
  const availableDates = [
    { label: "Aujourd'hui", value: 'today', available: true },
    { label: "Demain", value: 'tomorrow', available: true },
    { label: "Lundi", value: 'monday', available: true },
    { label: "Mardi", value: 'tuesday', available: false },
    { label: "Mercredi", value: 'wednesday', available: true },
  ];

  const availableTimes = ['09:00', '09:30', '10:00', '11:00', '14:30', '15:00', '16:30', '17:00'];

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  const updateBooking = (field, value) => {
    setBooking(prev => ({ ...prev, [field]: value }));
  };

  const handlePatientInfoChange = (e) => {
    const { name, value } = e.target;
    setBooking(prev => ({
      ...prev,
      patientInfo: { ...prev.patientInfo, [name]: value }
    }));
  };

  const submitBooking = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setStep(5);
    }, 800);
  };

  const rdvLinks = [
    {
      name: 'Services',
      path: '#',
      dropdown: [
        'Implants Dentaires',
        'Esthétique & Sourire',
        'Soins des Gencives',
        'Dentiste Enfant',
        'Orthodontie'
      ]
    },
    { name: 'L\'Équipe', path: '/equipe' },
    { name: 'Tarifs', path: '/tarifs' },
    { name: 'Contact', path: '/contact' },
  ];

  const emergencyBanner = (
    <div className="bg-[#b91c1c] text-white py-2 px-4 text-center text-xs font-bold tracking-tight">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
        <Asterisk className="w-3 h-3" />
        <span>
          Urgence dentaire ? Appelez immédiatement le{' '}
          <a href="tel:0478685555" className="underline underline-offset-2 hover:text-white/80 transition-colors">
            04 78 68 55 55
          </a>
        </span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <Navbar topBanner={emergencyBanner} customLinks={rdvLinks} />

      <main className="pt-24 lg:pt-32 pb-24 bg-surface">
        {/* Section 1: Hero */}
        <section className="bg-surface-container-low py-16 lg:py-24 text-center border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-4">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="headline-xl text-primary mb-6 tracking-tighter uppercase"
            >
              Prendre Rendez-vous en ligne
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="body-lg text-on-surface-variant mb-12 max-w-2xl mx-auto font-medium opacity-80"
            >
              Confirmation immédiate — Planifiez votre consultation clinique directement via notre interface Doctolib sécurisée.
            </motion.p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <div className="inline-flex items-center gap-2 bg-surface-container-lowest px-4 py-2 rounded-md border border-outline-variant shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span className="label-xs font-black text-primary uppercase tracking-widest">Confirmation Immédiate</span>
              </div>
              <div className="inline-flex items-center gap-2 bg-surface-container-lowest px-4 py-2 rounded-md border border-outline-variant shadow-sm">
                <MessageSquare className="w-4 h-4 text-primary" />
                <span className="label-xs font-black text-primary uppercase tracking-widest">Rappel par SMS</span>
              </div>
              <div className="inline-flex items-center gap-2 bg-surface-container-lowest px-4 py-2 rounded-md border border-outline-variant shadow-sm">
                <Lock className="w-4 h-4 text-secondary" />
                <span className="label-xs font-black text-primary uppercase tracking-widest">Sécurité Chiffrée</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Custom Booking Wizard */}
        <section className="py-20 bg-surface">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-2xl overflow-hidden relative">

              {/* Progress Bar */}
              <div className="h-2 w-full bg-surface-container-high absolute top-0 left-0">
                <div
                  className="h-full bg-secondary transition-all duration-500 ease-out"
                  style={{ width: `${(step / 5) * 100}%` }}
                ></div>
              </div>

              <div className="px-6 py-5 border-b border-outline-variant flex items-center justify-between bg-surface-container-low mt-2">
                <div className="flex items-center gap-3">
                  {step > 1 && step < 5 && (
                    <button
                      onClick={handleBack}
                      className="w-8 h-8 rounded-full bg-surface-container-lowest flex items-center justify-center border border-outline-variant hover:bg-surface-container-high transition-colors"
                    >
                      <span className="text-primary font-bold text-lg leading-none -mt-1">‹</span>
                    </button>
                  )}
                  <span className="label-sm font-black text-primary uppercase tracking-widest">
                    {step === 1 && "1. Motif de consultation"}
                    {step === 2 && "2. Choix du praticien"}
                    {step === 3 && "3. Date & Heure"}
                    {step === 4 && "4. Vos Coordonnées"}
                    {step === 5 && "Rendez-vous confirmé"}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-primary">
                  <Calendar className="w-4 h-4 text-secondary" />
                  <span className="label-xs font-black uppercase tracking-widest hidden sm:inline">Disponibilités en temps réel</span>
                </div>
              </div>

              <div className="min-h-[500px] p-6 lg:p-12 relative overflow-hidden bg-surface-container-lowest">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                    >
                      {motifs.map(m => (
                        <button
                          key={m.id}
                          onClick={() => { updateBooking('motif', m); handleNext(); }}
                          className={`p-6 rounded-lg border text-left transition-all group ${booking.motif?.id === m.id
                            ? 'border-primary bg-primary/5 shadow-md'
                            : 'border-outline-variant hover:border-primary hover:shadow-md bg-surface-container-lowest'
                            }`}
                        >
                          <div className="text-3xl mb-4 group-hover:scale-110 transition-transform origin-left">{m.icon}</div>
                          <h3 className="headline-sm text-primary mb-1 font-bold">{m.title}</h3>
                          <p className="label-xs text-on-surface-variant uppercase tracking-widest font-black">{m.duration}</p>
                        </button>
                      ))}
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      {praticiens.map(p => (
                        <button
                          key={p.id}
                          onClick={() => { updateBooking('praticien', p); handleNext(); }}
                          className={`w-full p-4 rounded-lg border text-left transition-all flex items-center gap-4 group ${booking.praticien?.id === p.id
                            ? 'border-primary bg-primary/5 shadow-md'
                            : 'border-outline-variant hover:border-primary hover:shadow-md bg-surface-container-lowest'
                            }`}
                        >
                          <div className="w-12 h-12 rounded-full bg-primary-container text-primary flex items-center justify-center font-bold shadow-inner border border-outline-variant group-hover:bg-primary group-hover:text-on-primary transition-colors">
                            {p.initial}
                          </div>
                          <div>
                            <h3 className="headline-sm text-primary font-bold">{p.name}</h3>
                            <p className="label-xs text-on-surface-variant uppercase tracking-widest font-black">{p.specialty}</p>
                          </div>
                        </button>
                      ))}
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                          <p className="label-sm font-black text-outline uppercase tracking-widest mb-4">1. Choisissez un jour</p>
                          <div className="space-y-3">
                            {availableDates.map(d => (
                              <button
                                key={d.value}
                                disabled={!d.available}
                                onClick={() => updateBooking('date', d.value)}
                                className={`w-full p-4 rounded-md border text-left transition-all font-bold ${booking.date === d.value
                                  ? 'border-primary bg-primary text-on-primary shadow-md'
                                  : d.available
                                    ? 'border-outline-variant hover:border-primary text-primary bg-surface-container-lowest'
                                    : 'border-outline-variant/30 bg-surface-container-high/50 text-on-surface-variant/30 cursor-not-allowed'
                                  }`}
                              >
                                {d.label} {d.available ? '' : '(Complet)'}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className={`transition-opacity duration-300 ${booking.date ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
                          <p className="label-sm font-black text-outline uppercase tracking-widest mb-4">2. Choisissez une heure</p>
                          <div className="grid grid-cols-2 gap-3">
                            {availableTimes.map(t => (
                              <button
                                key={t}
                                onClick={() => updateBooking('time', t)}
                                className={`p-3 rounded-md border text-center transition-all font-bold ${booking.time === t
                                  ? 'border-secondary bg-secondary text-on-secondary shadow-md'
                                  : 'border-outline-variant hover:border-secondary hover:text-secondary text-primary bg-surface-container-lowest'
                                  }`}
                              >
                                {t}
                              </button>
                            ))}
                          </div>

                          {booking.time && (
                            <button
                              onClick={handleNext}
                              className="w-full mt-8 bg-primary text-on-primary py-4 rounded-md font-black hover:bg-primary-container transition-all shadow-lg label-sm uppercase tracking-widest"
                            >
                              Continuer
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 4 && (
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="bg-surface-container-low p-6 rounded-lg mb-8 border border-outline-variant flex flex-col sm:flex-row gap-6">
                        <div className="flex-1">
                          <p className="label-xs font-black text-outline uppercase tracking-widest mb-1">Motif</p>
                          <p className="font-bold text-primary">{booking.motif?.title}</p>
                        </div>
                        <div className="flex-1">
                          <p className="label-xs font-black text-outline uppercase tracking-widest mb-1">Praticien</p>
                          <p className="font-bold text-primary">{booking.praticien?.name}</p>
                        </div>
                        <div className="flex-1">
                          <p className="label-xs font-black text-outline uppercase tracking-widest mb-1">Date & Heure</p>
                          <p className="font-bold text-secondary uppercase tracking-tight">{booking.date} à {booking.time}</p>
                        </div>
                      </div>

                      <form onSubmit={submitBooking} className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div>
                            <label className="block label-xs font-black text-outline uppercase tracking-widest mb-2">Prénom *</label>
                            <input
                              required
                              type="text"
                              name="firstName"
                              value={booking.patientInfo.firstName}
                              onChange={handlePatientInfoChange}
                              className="w-full px-5 py-4 rounded-md border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary transition-all font-medium italic"
                            />
                          </div>
                          <div>
                            <label className="block label-xs font-black text-outline uppercase tracking-widest mb-2">Nom *</label>
                            <input
                              required
                              type="text"
                              name="lastName"
                              value={booking.patientInfo.lastName}
                              onChange={handlePatientInfoChange}
                              className="w-full px-5 py-4 rounded-md border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary transition-all font-medium italic"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div>
                            <label className="block label-xs font-black text-outline uppercase tracking-widest mb-2">Téléphone *</label>
                            <input
                              required
                              type="tel"
                              name="phone"
                              value={booking.patientInfo.phone}
                              onChange={handlePatientInfoChange}
                              className="w-full px-5 py-4 rounded-md border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary transition-all font-medium italic"
                            />
                          </div>
                          <div>
                            <label className="block label-xs font-black text-outline uppercase tracking-widest mb-2">Email *</label>
                            <input
                              required
                              type="email"
                              name="email"
                              value={booking.patientInfo.email}
                              onChange={handlePatientInfoChange}
                              className="w-full px-5 py-4 rounded-md border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary transition-all font-medium italic"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="w-full bg-secondary text-on-secondary py-5 rounded-md font-black hover:bg-secondary-container transition-all shadow-xl label-sm uppercase tracking-widest mt-4"
                        >
                          Confirmer le rendez-vous
                        </button>
                      </form>
                    </motion.div>
                  )}

                  {step === 5 && (
                    <motion.div
                      key="step5"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-10"
                    >
                      <div className="w-24 h-24 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-8 shadow-inner border border-emerald-200">
                        <CheckCircle2 className="w-12 h-12" />
                      </div>
                      <h2 className="headline-xl text-primary mb-4 tracking-tighter uppercase">Rendez-vous Confirmé</h2>
                      <p className="body-lg text-on-surface-variant mb-8 max-w-md mx-auto leading-relaxed">
                        Merci {booking.patientInfo.firstName}, votre rendez-vous est bien enregistré pour le <strong className="text-primary">{booking.date} à {booking.time}</strong> avec le {booking.praticien?.name}.
                      </p>
                      <p className="label-sm font-black text-secondary uppercase tracking-widest mb-10">
                        Un SMS de confirmation vous a été envoyé.
                      </p>

                      <Link
                        to="/#localisation"
                        className="inline-flex items-center justify-center bg-primary text-on-primary px-8 py-4 rounded-md font-bold hover:bg-primary-container transition-all shadow-lg label-sm uppercase tracking-tight"
                      >
                        Retour à l'accueil
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: How it works steps */}
        <section className="py-24 bg-surface-container-low border-y border-outline-variant">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
              <div className="flex flex-col items-center text-center group">
                <div className="w-16 h-16 bg-primary rounded-md flex items-center justify-center text-on-primary shadow-lg mb-8 border border-outline-variant transition-transform group-hover:scale-110">
                  <Hand className="w-8 h-8 text-secondary" />
                </div>
                <h4 className="headline-sm text-primary mb-3 uppercase tracking-tight">1. Réservation Directe</h4>
                <p className="body-sm text-on-surface-variant leading-relaxed max-w-xs font-medium opacity-70">
                  Sélectionnez le motif de consultation clinique et le créneau qui convient à votre emploi du temps.
                </p>
              </div>

              <div className="flex flex-col items-center text-center group">
                <div className="w-16 h-16 bg-primary rounded-md flex items-center justify-center text-on-primary shadow-lg mb-8 border border-outline-variant transition-transform group-hover:scale-110">
                  <UserCircle className="w-8 h-8 text-secondary" />
                </div>
                <h4 className="headline-sm text-primary mb-3 uppercase tracking-tight">2. Identification Patient</h4>
                <p className="body-sm text-on-surface-variant leading-relaxed max-w-xs font-medium opacity-70">
                  Utilisez vos accès Doctolib sécurisés ou créez un dossier patient en quelques minutes.
                </p>
              </div>

              <div className="flex flex-col items-center text-center group">
                <div className="w-16 h-16 bg-primary rounded-md flex items-center justify-center text-on-primary shadow-lg mb-8 border border-outline-variant transition-transform group-hover:scale-110">
                  <BadgeCheck className="w-8 h-8 text-secondary" />
                </div>
                <h4 className="headline-sm text-primary mb-3 uppercase tracking-tight">3. Confirmation Clinique</h4>
                <p className="body-sm text-on-surface-variant leading-relaxed max-w-xs font-medium opacity-70">
                  Recevez instantanément votre confirmation par email et un rappel SMS 24h avant votre rendez-vous.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Phone Fallback Card */}
        <section className="py-24 bg-surface">
          <div className="max-w-3xl mx-auto px-4">
            <div className="bg-surface-container-low border border-outline-variant shadow-2xl rounded-md p-10 lg:p-16 relative overflow-hidden text-center group">
              <div className="absolute top-0 right-0 p-12 opacity-5 text-primary rotate-12 group-hover:rotate-6 transition-transform">
                <Headphones size={240} strokeWidth={1} />
              </div>

              <div className="relative z-10">
                <h2 className="headline-md text-primary mb-4 uppercase tracking-tighter">Assistance à la Prise de RDV</h2>
                <p className="body-md text-on-surface-variant font-medium mb-10 max-w-sm mx-auto italic">
                  Si vous ne trouvez pas de créneau correspondant à vos besoins ou pour une consultation spécifique, notre secrétariat est à votre écoute.
                </p>

                <a
                  href="tel:0478685555"
                  className="headline-xl text-primary block mb-6 hover:text-primary-container transition-colors tracking-tighter uppercase font-black"
                >
                  04 78 68 55 55
                </a>

                <p className="label-xs font-black tracking-widest text-secondary uppercase italic">
                  Lundi à Vendredi · 09:00 – 19:00
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer minimal={true} />
    </div>
  );
};

export default RendezVous;
