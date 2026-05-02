import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import { 
  Calendar, 
  Phone, 
  MapPin, 
  ChevronDown, 
  Star, 
  Shield, 
  CreditCard, 
  FileText,
  CheckCircle,
  ArrowRight,
  Stethoscope,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Implants = () => {
  const [activeTab, setActiveTab] = useState('Implant Dentaire');
  const [openFaq, setOpenFaq] = useState(null);

  const tabs = ['Prothèse', 'Bridge classique', 'Appareil Amovible', 'Implant Dentaire'];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-24 lg:pt-32">
        {/* Section 1: Hero */}
        <section className="bg-surface-container-low py-16 lg:py-24 border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <p className="label-sm font-bold text-primary uppercase tracking-widest mb-4">Implant Dentaire · La Solution Permanente</p>
                <h1 className="headline-xl text-primary leading-[1.1] mb-6 uppercase tracking-tighter">
                  Retrouvez une dent solide, stable et esthétique.
                </h1>
                <p className="body-lg text-on-surface-variant mb-10 leading-relaxed max-w-xl font-medium opacity-80">
                  Plus de 500 implants posés par notre équipe avec une prise en charge et suivi d'experts pour une précision clinique absolue.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/rendez-vous" className="bg-primary text-on-primary px-8 py-4 rounded-md font-bold flex items-center gap-2 hover:bg-primary-container transition-all shadow-lg label-sm uppercase tracking-tight inline-flex">
                    <Calendar className="w-5 h-5 text-secondary" />
                    Prendre RDV
                  </Link>
                  <button className="px-8 py-4 rounded-md font-bold text-primary border-2 border-outline hover:bg-surface-container-high transition-all label-sm uppercase tracking-tight">
                    Appeler le cabinet
                  </button>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
              >
                <div className="w-full h-full min-h-[400px] lg:min-h-[500px] bg-surface-container rounded-lg overflow-hidden shadow-2xl relative border border-outline-variant">
                  <img 
                    src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=1000" 
                    alt="Dentiste souriante en blouse blanche" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Section 2: Stats bar */}
        <section className="bg-primary py-12 border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-x divide-on-primary/10 text-center lg:text-left">
              <div className="px-4">
                <p className="headline-lg text-on-primary mb-2">500+</p>
                <p className="label-xs font-bold text-on-primary-container uppercase tracking-widest">IMPLANTS POSÉS</p>
              </div>
              <div className="px-4">
                <p className="headline-lg text-on-primary mb-2">4.9/5</p>
                <p className="label-xs font-bold text-on-primary-container uppercase tracking-widest">SATISFACTION PATIENTS</p>
              </div>
              <div className="px-4">
                <p className="headline-lg text-on-primary mb-2">20+ ans</p>
                <p className="label-xs font-bold text-on-primary-container uppercase tracking-widest">D'EXPÉRIENCE</p>
              </div>
              <div className="px-4">
                <p className="headline-lg text-on-primary mb-2">Inclus</p>
                <p className="label-xs font-bold text-on-primary-container uppercase tracking-widest">SUIVI À VIE</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Why implant */}
        <section className="py-24 bg-surface-container-lowest">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
            <h2 className="headline-lg text-primary mb-4 uppercase tracking-tight">Qu'est-ce qu'un implant ?</h2>
            <p className="body-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed font-medium opacity-80 uppercase tracking-tight">
              Une solution durable en trois parties pour remplacer une dent manquante de manière invisible et confortable.
            </p>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-10 rounded-md border border-outline-variant bg-surface-container shadow-md text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center mb-8 border border-outline-variant">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="headline-sm text-primary mb-4 font-bold uppercase tracking-tight">La racine en titane</h3>
              <p className="body-sm text-on-surface-variant leading-relaxed opacity-80 font-medium">
                Vis biocompatible insérée dans l'os, jouant le rôle de racine artificielle ultra-résistante.
              </p>
            </div>
            <div className="p-10 rounded-md border border-outline-variant bg-surface-container shadow-md text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center mb-8 border border-outline-variant">
                <ArrowRight className="w-8 h-8 rotate-45 text-secondary" />
              </div>
              <h3 className="headline-sm text-primary mb-4 font-bold uppercase tracking-tight">Le pilier</h3>
              <p className="body-sm text-on-surface-variant leading-relaxed opacity-80 font-medium">
                Le pilier de jonction qui connecte solidement l'implant à la partie visible de la dent.
              </p>
            </div>
            <div className="p-10 rounded-md border border-outline-variant bg-surface-container shadow-md text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center mb-8 border border-outline-variant">
                <CheckCircle className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="headline-sm text-primary mb-4 font-bold uppercase tracking-tight">La couronne</h3>
              <p className="body-sm text-on-surface-variant leading-relaxed opacity-80 font-medium">
                La partie visible en céramique sculptée sur-mesure pour un rendu esthétique parfait.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Comparison table */}
        <section className="py-24 bg-surface border-y border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="label-sm font-bold text-primary uppercase tracking-widest mb-4">Choisir la meilleure solution</p>
              <h2 className="headline-lg text-primary uppercase tracking-tight">Comparatif des techniques</h2>
            </div>
            
            {/* Tab Selector */}
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2.5 rounded-md text-xs font-black uppercase tracking-widest transition-all border ${
                    activeTab === tab 
                    ? 'bg-primary text-on-primary border-primary shadow-xl scale-105' 
                    : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:bg-surface-container-low'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="overflow-x-auto rounded-lg border border-outline-variant shadow-xl">
              <table className="w-full bg-surface-container-lowest text-left">
                <thead>
                  <tr className="bg-surface-container border-b border-outline-variant">
                    <th className="px-8 py-6 label-sm font-black text-on-surface-variant uppercase tracking-widest">Critères</th>
                    <th className="px-8 py-6 label-sm font-black text-on-surface-variant uppercase tracking-widest">Bridge classique</th>
                    <th className="px-8 py-6 label-sm font-black text-on-surface-variant uppercase tracking-widest">Appareil Amovible</th>
                    <th className="px-8 py-6 label-sm font-black text-on-primary uppercase tracking-widest bg-primary">Implant Dentaire</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  <tr className="hover:bg-surface-container-low transition-colors">
                    <td className="px-8 py-6 headline-sm text-primary italic uppercase tracking-tight">Confort & Sensation</td>
                    <td className="px-8 py-6 body-md text-on-surface-variant font-medium">Correct</td>
                    <td className="px-8 py-6 body-md text-on-surface-variant font-medium">Moyen</td>
                    <td className="px-8 py-6 headline-sm text-primary bg-primary-container/20 font-black uppercase tracking-tight">Comme une dent réelle</td>
                  </tr>
                  <tr className="hover:bg-surface-container-low transition-colors">
                    <td className="px-8 py-6 headline-sm text-primary italic uppercase tracking-tight">Durabilité</td>
                    <td className="px-8 py-6 body-md text-on-surface-variant font-medium">10 – 15 ans</td>
                    <td className="px-8 py-6 body-md text-on-surface-variant font-medium">5 – 10 ans</td>
                    <td className="px-8 py-6 headline-sm text-primary bg-primary-container/20 font-black uppercase tracking-tight">À vie</td>
                  </tr>
                  <tr className="hover:bg-surface-container-low transition-colors">
                    <td className="px-8 py-6 headline-sm text-primary italic uppercase tracking-tight">Préservation de l'os</td>
                    <td className="px-8 py-6 body-md text-on-surface-variant font-medium">Non</td>
                    <td className="px-8 py-6 body-md text-on-surface-variant font-medium">Non</td>
                    <td className="px-8 py-6 headline-sm text-primary bg-primary-container/20 font-black uppercase tracking-tight">Excellente</td>
                  </tr>
                  <tr className="hover:bg-surface-container-low transition-colors">
                    <td className="px-8 py-6 headline-sm text-primary italic uppercase tracking-tight">Entretien</td>
                    <td className="px-8 py-6 body-md text-on-surface-variant font-medium">Normal</td>
                    <td className="px-8 py-6 body-md text-on-surface-variant font-medium">Retrait quotidien</td>
                    <td className="px-8 py-6 headline-sm text-primary bg-primary-container/20 font-black uppercase tracking-tight">Simple brossage</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Section 5: Process steps */}
        <section className="py-24 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Votre parcours de soin</p>
            </div>
            
            <div className="relative max-w-4xl mx-auto">
              <div className="absolute left-[31px] lg:left-1/2 top-4 bottom-4 w-px bg-gray-100 hidden lg:block"></div>
              
              <div className="space-y-12">
                {[
                  { n: 1, title: 'Consultation & Bilan 3D', desc: 'Examen complet, scanner 3D et plan de traitement personnalisé.', align: 'right' },
                  { n: 2, title: 'Pose de l\'implant', desc: 'Intervention indolore sous anesthésie locale. 30 min par dent.', align: 'left' },
                  { n: 3, title: 'Cicatrisation', desc: 'Phase d\'ostéointégration durant 2 à 6 mois pour une solidité totale.', align: 'right' },
                  { n: 4, title: 'Pose de la couronne', desc: 'Fixation de votre dent définitive en céramique haute qualité.', align: 'left' },
                  { n: 5, title: 'Suivi régulier', desc: 'Contrôles annuels pour garantir la longévité de votre sourire.', align: 'right' },
                ].map((step, idx) => (
                  <div key={idx} className={`flex items-center gap-8 ${step.align === 'left' ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
                    <div className="lg:w-1/2 flex justify-center">
                      <div className="w-full lg:max-w-sm bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <h4 className="font-bold text-[#002B5B] mb-2">{step.title}</h4>
                        <p className="text-sm text-gray-400 leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                    <div className="flex-shrink-0 w-16 h-16 rounded-full bg-[#002B5B] text-white flex items-center justify-center font-bold text-xl relative z-10 border-4 border-white shadow-lg">
                      {step.n}
                    </div>
                    <div className="lg:w-1/2 hidden lg:block"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Pricing */}
        <section className="py-24 bg-surface-container-low border-b border-outline-variant">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-primary rounded-lg border border-outline-variant shadow-2xl p-12 text-center group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent"></div>
              <span className="inline-block px-4 py-1.5 rounded-md bg-secondary text-on-secondary label-xs font-black uppercase tracking-widest mb-8 relative z-10">
                TARIFICATION TRANSPARENTE
              </span>
              <p className="body-md text-on-primary/60 font-medium mb-4 italic relative z-10">Investissez dans votre santé à long terme</p>
              <h2 className="headline-xl text-on-primary mb-8 group-hover:scale-105 transition-transform relative z-10 uppercase tracking-tighter">
                À partir de 1 200€
              </h2>
              <p className="body-sm text-on-primary/70 max-w-xl mx-auto mb-10 leading-relaxed relative z-10 font-medium italic">
                Par implant complet (implant + pilier + couronne). Nous fournissons un devis détaillé et transparent dès le premier rendez-vous.
              </p>
              <button className="bg-secondary text-on-secondary px-12 py-4 rounded-md font-black hover:bg-secondary-container transition-all shadow-lg hover:shadow-secondary/20 relative z-10 label-sm uppercase tracking-widest">
                Obtenir mon devis
              </button>
            </div>
          </div>
        </section>

        {/* Section 7: Before/After gallery */}
        <section className="py-24 bg-surface-container-lowest border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
            <h2 className="headline-lg text-primary flex items-center justify-center gap-4 uppercase tracking-tight">
              <span className="w-8 h-1 bg-secondary rounded-full hidden sm:block"></span>
              Résultats Réels
              <span className="w-8 h-1 bg-secondary rounded-full hidden sm:block"></span>
            </h2>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-center gap-8 lg:gap-12">
            {[
              { label: 'Remplacement dent frontale' },
              { label: 'Réhabilitation complète' },
              { label: 'Implant Prémolaire' },
            ].map((item, idx) => (
              <div key={idx} className="w-full sm:w-[300px] group">
                <div className="bg-surface-container-lowest p-2 rounded-md shadow-md border border-outline-variant mb-6 group-hover:shadow-xl transition-all">
                  <div className="bg-surface-container rounded-md aspect-[4/3] flex items-center justify-center overflow-hidden grayscale group-hover:grayscale-0 transition-all border border-outline-variant">
                    <img 
                      src={`https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600&sig=${idx}`} 
                      alt={item.label}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <p className="label-sm font-black text-primary text-center px-4 uppercase tracking-tight italic">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 8: Patient testimonials */}
        <section className="py-24 bg-primary text-on-primary overflow-hidden border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
            <p className="label-xs font-bold text-secondary uppercase tracking-widest text-center">Paroles de patients</p>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Marie-Laure D.', text: "L'expérience était formidable et digne de confiance. Le praticien a été serein et compétent. Je suis très satisfaite." },
              { name: 'Jean-Pierre L.', text: "Expertise technique irréprochable. Le matériel est de pointe et les explications sont claires. Le résultat esthétique est bluffant." },
              { name: 'David B.', text: "Excellent suivi post-opératoire. On se sent vraiment accompagné et en sécurité. Je recommande le cabinet les yeux fermés." },
            ].map((review, idx) => (
              <div key={idx} className="bg-primary-container/30 p-10 rounded-md border border-outline-variant backdrop-blur hover:bg-primary-container/50 transition-colors shadow-lg">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />)}
                </div>
                <p className="body-md text-on-primary/80 leading-relaxed mb-8 italic font-medium">"{review.text}"</p>
                <p className="headline-sm text-on-primary-container font-black uppercase tracking-tight">— {review.name}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 9: FAQ accordion */}
        <section className="py-24 bg-surface-container-lowest border-b border-outline-variant">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="headline-lg text-primary text-center mb-16 uppercase tracking-tight font-black">Questions fréquentes</h2>
            <div className="space-y-4">
              {[
                { q: "Est-ce que la pose d'implant est douloureuse ?", a: "Non, l'intervention se fait sous anesthésie locale et est totalement indolore. Un léger inconfort peut apparaître après la séance, parfaitement gérable avec des antalgiques classiques." },
                { q: "Quelle est la durée de vie d'un implant ?", a: "Avec une bonne hygiène bucco-dentaire et un suivi régulier, un implant dentaire est conçu pour durer toute la vie. La couronne, elle, peut être remplacée après 15-20 ans selon l'usure." },
                { q: "Suis-je éligible aux implants dentaires ?", a: "La plupart des adultes le sont. Une bonne santé gingivale et un volume osseux suffisant sont nécessaires. Un bilan complet nous permettra de valider votre éligibilité." },
                { q: "Quel est le remboursement par la Sécurité Sociale ?", a: "L'implant lui-même est peu remboursé, mais la couronne prothétique bénéficie d'une prise en charge. Nous vous conseillons de vous rapprocher de votre mutuelle." },
                { q: "Combien de temps dure le traitement complet ?", a: "Entre le premier rendez-vous et la dent définitive, il faut compter 3 à 6 mois pour assurer une parfaite intégration osseuse de l'implant." },
                { q: "Puis-je poser plusieurs implants en une fois ?", a: "Oui, il est tout à fait possible et même fréquent de poser plusieurs implants lors d'une même séance chirurgicale pour votre confort." },
              ].map((faq, idx) => (
                <div key={idx} className="border-b border-outline-variant last:border-0 overflow-hidden">
                  <button 
                    onClick={() => toggleFaq(idx)}
                    className="w-full py-6 flex justify-between items-center text-left hover:text-primary transition-colors group"
                  >
                    <span className="body-lg font-black text-on-surface-variant group-hover:text-primary uppercase tracking-tight">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-outline transition-transform duration-300 ${openFaq === idx ? 'rotate-180 text-secondary' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {openFaq === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 body-md text-on-surface-variant opacity-80 leading-relaxed font-medium">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 10: Financing */}
        <section className="py-24 bg-surface border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-surface-container-lowest rounded-lg p-12 lg:p-20 shadow-xl border border-outline-variant">
              <div className="lg:grid lg:grid-cols-2 lg:gap-20 items-center mb-16">
                <div>
                  <h2 className="headline-lg text-primary mb-6 uppercase tracking-tight">Financement & Mutuelles</h2>
                  <p className="body-lg text-on-surface-variant leading-relaxed font-medium opacity-80 italic">
                    Nous vous accompagnons dans toutes les aides et conditions de paiement pour faciliter votre accès aux soins d'excellence.
                  </p>
                </div>
                <div className="hidden lg:block">
                  <p className="label-sm font-bold text-on-surface-variant bg-surface-container-low p-6 rounded-md italic leading-relaxed border border-outline-variant uppercase tracking-tight">
                    "Plus d'idées sur le financement de votre implant, nous mettons tout en oeuvre pour rendre les soins accessibles avec des solutions souples."
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-8 rounded-md bg-surface-container-low text-center border border-outline-variant shadow-sm transition-transform hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-md bg-primary-container shadow-md mx-auto flex items-center justify-center text-primary mb-6 border border-outline-variant">
                    <Shield className="w-6 h-6" />
                  </div>
                  <h4 className="label-sm font-black text-primary mb-2 uppercase tracking-widest">Entente Mutuelle</h4>
                  <p className="label-xs text-on-surface-variant italic font-bold tracking-tight uppercase">Prise en charge optimale</p>
                </div>
                <div className="p-8 rounded-md bg-surface-container-low text-center border border-outline-variant shadow-sm transition-transform hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-md bg-primary-container shadow-md mx-auto flex items-center justify-center text-primary mb-6 border border-outline-variant">
                    <CreditCard className="w-6 h-6" />
                  </div>
                  <h4 className="label-sm font-black text-primary mb-2 uppercase tracking-widest">Paiements échelonnés</h4>
                  <p className="label-xs text-on-surface-variant italic font-bold tracking-tight uppercase">Jusqu'à 12 fois sans frais</p>
                </div>
                <div className="p-8 rounded-md bg-surface-container-low text-center border border-outline-variant shadow-sm transition-transform hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-md bg-primary-container shadow-md mx-auto flex items-center justify-center text-primary mb-6 border border-outline-variant">
                    <FileText className="w-6 h-6" />
                  </div>
                  <h4 className="label-sm font-black text-primary mb-2 uppercase tracking-widest">Devis Rapide</h4>
                  <p className="label-xs text-on-surface-variant italic font-bold tracking-tight uppercase">Réponse sous 48 heures</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 11: Bottom CTA */}
        <section className="py-24 px-4 sm:px-8 bg-surface-container-low">
          <div className="max-w-7xl mx-auto bg-primary rounded-lg py-20 px-8 text-center text-on-primary shadow-2xl relative overflow-hidden group border border-outline-variant">
            <div className="absolute inset-0 bg-secondary/5 group-hover:bg-secondary/10 transition-colors"></div>
            
            <h2 className="headline-lg mb-10 relative z-10 uppercase tracking-tighter max-w-4xl mx-auto">Prenez rendez-vous pour une consultation implant experte.</h2>
            
            <div className="flex flex-col lg:flex-row items-center justify-center gap-12 relative z-10">
              <Link to="/rendez-vous" className="bg-secondary text-on-secondary px-10 py-5 rounded-md font-black hover:bg-secondary-container transition-all shadow-xl transform hover:scale-105 active:scale-95 label-sm uppercase tracking-widest inline-block">
                Réserver mon créneau
              </Link>
              <div className="flex items-center gap-4 group/call whitespace-nowrap">
                <div className="w-14 h-14 rounded-full bg-on-primary/10 flex items-center justify-center group-hover/call:bg-on-primary/20 transition-all border border-on-primary/20">
                  <Phone className="w-7 h-7 text-on-secondary" />
                </div>
                <a href="tel:0478600000" className="headline-xl text-on-secondary hover:text-on-secondary transition-colors tracking-tight font-black">
                  04 78 60 00 00
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Implants;
