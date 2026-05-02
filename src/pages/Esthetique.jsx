import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import { 
  ChevronDown, 
  Calendar, 
  Star, 
  CheckCircle, 
  Search, 
  ClipboardList, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Esthetique = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const beforeAfterResults = [
    { title: 'Blanchiment Flash', desc: 'Résultats blancheur en 60 minutes.', placeholder: 'Dents avant/après traitement flash' },
    { title: 'Facettes E-Max', desc: 'Correction de l\'alignement de la tente.', placeholder: 'Sourire avant/après facettes céramiques' },
    { title: 'Kit Ambulatoire', desc: 'Sourire éclat durable et progressif.', placeholder: 'Progression blancheur kit domicile' },
  ];

  const solutions = [
    {
      icon: <Sparkles className="w-6 h-6 text-secondary" />,
      title: 'Blanchiment en cabinet',
      desc: 'Utilisation d\'une lampe LED de haute intensité pour des résultats immédiats et spectaculaires.',
      tag: 'Résultats visibles en 1 heure'
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-secondary" />,
      title: 'Gouttières Ambulatoires',
      desc: 'Gouttières thermoformées sur-mesure pour un blanchiment doux et efficace à domicile.',
      tag: 'Traitement progressif à domicile'
    },
    {
      icon: <Star className="w-6 h-6 text-secondary" />,
      title: 'Facettes en céramique',
      desc: 'Fines pellicules de céramique fixées sur l\'émail pour corriger forme, teinte et position.',
      tag: 'Correction esthétique permanente'
    },
  ];

  const steps = [
    { icon: <Search className="w-6 h-6" />, title: 'Bilan bucco-dentaire gratuit', desc: 'Examen complet pour évaluer la santé de vos gencives et l\'absence de caries.' },
    { icon: <ClipboardList className="w-6 h-6" />, title: 'Plan de traitement personnalisé', desc: 'Simulation 3D et choix de la teinte idéale selon votre morphologie faciale.' },
    { icon: <CheckCircle className="w-6 h-6" />, title: 'Séance(s) de traitement', desc: 'Réalisation du soin dans des conditions d\'asepsie et de confort optimales.' },
    { icon: <Sparkles className="w-6 h-6" />, title: 'Résultat & suivi', desc: 'Contrôle de la stabilité du résultat et conseils d\'entretien post-traitement.', active: true },
  ];

  const faqs = [
    { q: 'Est-ce que le blanchiment dentaire fait mal ?', a: 'Le blanchiment dentaire professionnel est conçu pour être confortable. Une légère sensibilité passagère peut apparaître chez certains patients, mais elle disparaît généralement en 24 à 48 heures.' },
    { q: 'Combien de temps dure le résultat ?', a: 'La durée des résultats dépend de votre hygiène de vie (consommation de café, thé, tabac). En moyenne, un blanchiment professionnel dure entre 1 et 3 ans. Un entretien régulier permet de prolonger l\'éclat.' },
    { q: 'Tout le monde peut-il bénéficier de facettes ?', a: 'Les facettes sont recommandées pour corriger la teinte, la forme ou l\'alignement léger. Un bilan préalable est nécessaire pour s\'assurer que vos dents et gencives sont saines avant la pose.' },
    { q: 'Quel est le prix d\'une facette en céramique ?', a: 'Le coût dépend du matériau utilisé et de la complexité du cas. Nous établissons un devis précis lors de votre première consultation esthétique.' },
  ];

  const testimonials = [
    { name: 'Marie C.', text: "Une expérience incroyable. J'avais peur de la douleur pour le blanchiment mais l'équipe a été aux petits soins. Mon sourire est transformé !", label: 'Patient Esthétique' },
    { name: 'Thomas B.', text: "Le résultat des facettes est d'un naturel bluffant. Personne ne devine que c'est fait, mais tout le monde me dit que j'ai bonne mine !", label: 'Patient Facettes' },
    { name: 'Sophie R.', text: "Excellence et professionnalisme. Le Dr. et son assistante font plus à écouter. La clinique est moderne et relaxante.", label: 'Patient Esthétique' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-24 lg:pt-32">
        {/* Section 1: Hero */}
        <section className="bg-surface-container-low py-12 lg:py-24 border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <p className="label-sm font-bold text-primary uppercase tracking-widest mb-4">ESTHÉTIQUE DENTAIRE PREMIUM</p>
                <h1 className="headline-xl text-primary leading-tight mb-6 uppercase tracking-tighter">
                  Retrouvez un <br className="hidden lg:block" /> Sourire Éclatant
                </h1>
                <p className="body-lg text-on-surface-variant mb-10 leading-relaxed max-w-xl">
                  Blanchiment dentaire et facettes en céramique — des résultats visibles dès la première séance dans notre clinique lyonnaise de pointe.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/rendez-vous" className="bg-primary text-on-primary px-8 py-4 rounded-md font-bold flex items-center gap-2 hover:bg-primary-container transition-all shadow-lg label-sm uppercase tracking-tight inline-flex">
                    <Calendar className="w-5 h-5 text-secondary" />
                    Prendre RDV
                  </Link>
                  <button className="px-8 py-4 rounded-md font-bold text-primary border-2 border-outline hover:bg-surface-container-high transition-all label-sm uppercase tracking-tight">
                    Les Tarifs
                  </button>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="w-full aspect-square bg-primary rounded-lg flex items-center justify-center text-8xl shadow-2xl relative overflow-hidden group border border-outline-variant">
                  <div className="absolute inset-0 bg-gradient-to-tr from-secondary/10 to-transparent"></div>
                  <div className="relative z-10 transition-transform duration-500 group-hover:scale-110">😊</div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary rounded-full border-8 border-surface-container-low hidden lg:flex items-center justify-center shadow-xl">
                  <Sparkles className="w-12 h-12 text-on-secondary" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Section 2: Before/After Results */}
        <section className="py-24 bg-surface-container-lowest border-t border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
            <h2 className="headline-lg text-primary mb-4 uppercase tracking-tight">Résultats Réels</h2>
            <div className="w-16 h-1 bg-secondary mx-auto rounded-full"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {beforeAfterResults.map((result, idx) => (
              <div key={idx} className="group">
                <div className="w-full h-56 bg-surface-container rounded-md mb-6 overflow-hidden relative border border-outline-variant shadow-md">
                  <div className="absolute inset-0 flex items-center justify-center text-on-surface-variant text-sm font-medium p-8 text-center italic opacity-60">
                    [Image: {result.placeholder}]
                  </div>
                  <div className="absolute top-4 left-4 bg-surface-container-lowest/90 backdrop-blur px-3 py-1 rounded-full label-xs font-black uppercase tracking-wider text-on-surface-variant">AVANT</div>
                  <div className="absolute top-4 right-4 bg-secondary px-3 py-1 rounded-full label-xs font-black uppercase tracking-wider text-on-secondary shadow-lg">APRÈS</div>
                </div>
                <h3 className="headline-sm text-primary mb-2 font-bold uppercase tracking-tight">{result.title}</h3>
                <p className="body-md text-on-surface-variant italic mb-4 leading-relaxed">"{result.desc}"</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Treatment Options */}
        <section className="py-24 bg-surface-container-low border-y border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
            <p className="label-sm font-bold text-primary uppercase tracking-widest mb-4">Nos Solutions Esthétiques</p>
            <h2 className="headline-lg text-primary mb-4 uppercase tracking-tight">Un diagnostic précis pour une solution sur-mesure</h2>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {solutions.map((sol, idx) => (
              <div key={idx} className="bg-surface-container-lowest p-8 lg:p-10 rounded-md border border-outline-variant shadow-md hover:shadow-xl transition-all group">
                <div className="w-14 h-14 bg-surface-container rounded-md flex items-center justify-center mb-8 group-hover:scale-110 transition-transform border border-outline-variant">
                  {sol.icon}
                </div>
                <h3 className="headline-sm text-primary mb-4 font-bold uppercase tracking-tight">{sol.title}</h3>
                <p className="body-sm text-on-surface-variant leading-relaxed mb-8">
                  {sol.desc}
                </p>
                <div className="text-secondary text-xs font-black mb-6 flex items-center gap-2 uppercase tracking-widest">
                  <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
                  {sol.tag}
                </div>
                <button className="text-primary font-bold label-sm flex items-center gap-2 group/btn uppercase tracking-tight">
                  En savoir plus 
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform text-secondary" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Process Steps */}
        <section className="py-24 bg-primary text-on-primary border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20">
            <p className="label-sm font-bold text-secondary uppercase tracking-widest mb-4">Votre parcours vers un nouveau sourire</p>
            <h2 className="headline-lg font-black mb-4 uppercase tracking-tighter">Une méthodologie clinique rigoureuse pour votre sécurité</h2>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative text-center">
              {/* Desktop Connecting Line */}
              <div className="absolute top-8 left-0 w-full h-[1px] bg-primary-container hidden lg:block"></div>
              
              {steps.map((step, idx) => (
                <div key={idx} className="relative flex flex-col items-center group">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-8 relative z-10 transition-transform duration-500 group-hover:scale-110 border-2 ${step.active ? 'bg-secondary border-secondary shadow-lg shadow-secondary/20' : 'bg-primary-container border-outline'}`}>
                    <div className="text-on-primary">
                      {React.cloneElement(step.icon, { className: 'w-6 h-6' })}
                    </div>
                  </div>
                  <h3 className="headline-sm font-bold mb-4 uppercase tracking-tight">{step.title}</h3>
                  <p className="body-sm text-on-primary/60 leading-relaxed max-w-[240px]">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: FAQ Accordion */}
        <section className="py-24 bg-surface-container-lowest border-b border-outline-variant">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-16">
              <h2 className="headline-lg text-primary uppercase tracking-tight">Questions Fréquentes</h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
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
                        transition={{ duration: 0.3 }}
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

        {/* Section 6: Testimonials */}
        <section className="py-24 bg-surface border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-surface-container-lowest p-10 rounded-md shadow-md hover:shadow-xl transition-all relative border border-outline-variant">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />)}
                </div>
                <p className="body-md text-on-surface-variant leading-relaxed mb-8 italic font-medium">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-black text-xs border border-outline-variant">
                    {t.name.split(' ')[0][0]}
                  </div>
                  <div>
                    <p className="headline-sm text-primary text-sm font-black tracking-tight">{t.name}</p>
                    <p className="label-xs font-black text-secondary uppercase tracking-widest">{t.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 7: CTA Banner */}
        <section className="py-24 px-4 sm:px-8 bg-surface-container-low">
          <div className="max-w-7xl mx-auto bg-primary rounded-lg py-20 px-8 text-center text-on-primary shadow-2xl relative overflow-hidden border border-outline-variant">
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent"></div>
            <h2 className="headline-lg mb-6 relative z-10 tracking-tight uppercase">Prêt à transformer votre sourire ?</h2>
            <p className="body-lg text-on-primary/70 max-w-2xl mx-auto mb-10 leading-relaxed relative z-10 font-medium">
              Nos experts vous attendent pour un bilan esthétique complet. Redécouvrez le plaisir de sourire sans complexe.
            </p>
            <Link to="/rendez-vous" className="bg-secondary text-on-secondary px-10 py-5 rounded-md font-black hover:bg-secondary-container transition-all shadow-lg transform hover:scale-105 relative z-10 label-sm uppercase tracking-widest inline-block">
              Réserver une consultation
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Esthetique;
