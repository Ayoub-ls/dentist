import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { 
  Check, 
  HelpCircle, 
  Info, 
  ArrowRight,
  ShieldCheck,
  CreditCard,
  HeartPulse,
  Sparkles,
  Asterisk,
  Calendar
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const Tarifs = () => {
  const categories = [
    {
      id: 'dentisterie-generale',
      title: 'Dentisterie Générale',
      subtitle: 'Soins fondamentaux et préventifs',
      icon: HeartPulse,
      items: [
        { name: 'Consultation bucco-dentaire', price: '23,00 €', detail: 'Tarif conventionné' },
        { name: 'Détartrage complet (Haut & Bas)', price: '28,92 €', detail: 'Tarif conventionné' },
        { name: 'Traitement de carie (1 face)', price: '26,97 €', detail: 'Selon profondeur' },
        { name: 'Extraction dentaire simple', price: '33,44 €', detail: 'Hors acte complexe' },
        { name: 'Radiographie panoramique', price: '20,00 €', detail: 'Bilan complet' },
      ]
    },
    {
      id: 'implantologie',
      title: 'Implantologie',
      subtitle: 'Solutions de remplacement permanent',
      icon: ShieldCheck,
      items: [
        { name: 'Implant Dentaire (Titane Grade 5)', price: 'À partir de 650 €', detail: 'Étude implantaire incluse' },
        { name: 'Pilier implantaire personnalisé', price: 'À partir de 150 €', detail: 'Conception CAO/DAO' },
        { name: 'Couronne sur implant (Zircone)', price: 'À partir de 550 €', detail: 'Esthétique naturelle' },
        { name: 'Scanner 3D (Cone Beam)', price: '69,00 €', detail: 'Indispensable diagnostic' },
      ]
    },
    {
      id: 'esthetique',
      title: 'Esthétique & Sourire',
      subtitle: 'Sublimez votre expression',
      icon: Sparkles,
      items: [
        { name: 'Blanchiment au fauteuil (Lampes LED)', price: '350,00 €', detail: 'Résultat immédiat' },
        { name: 'Facette Céramique E-Max', price: 'À partir de 600 €', detail: 'Sur mesure' },
        { name: 'Inlay-Onlay Céramique', price: 'À partir de 350 €', detail: 'Restauration durable' },
        { name: 'Gingivoplastie', price: 'Sur devis', detail: 'Remodelage esthétique' },
      ]
    }
  ];

  const emergencyBanner = (
    <div className="bg-secondary text-on-secondary py-2 px-4 text-center text-[10px] font-black tracking-widest uppercase">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
        <Asterisk className="w-3 h-3" />
        <span>
          Urgence dentaire Lyon 3 — Ligne directe :{' '}
          <a href="tel:0478685555" className="underline underline-offset-2 hover:opacity-80 transition-opacity">
            04 78 68 55 55
          </a>
        </span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-surface">
      <Navbar topBanner={emergencyBanner} />

      <main className="pt-24 lg:pt-32 pb-24">
        {/* Hero Section */}
        <section className="bg-surface-container-low py-16 lg:py-24 text-center border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-4">
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="label-sm text-secondary font-black tracking-[0.3em] uppercase mb-4 block"
            >
              Transparence & Honoraires
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="headline-xl text-primary mb-6 tracking-tighter uppercase"
            >
              Tarifs et Remboursements
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="body-lg text-on-surface-variant mb-12 max-w-2xl mx-auto font-medium opacity-80 italic"
            >
              Une approche éthique de la tarification. Nous pratiquons le Tiers-Payant et vous accompagnons dans vos démarches de prise en charge mutuelle.
            </motion.p>

            <div className="flex flex-wrap items-center justify-center gap-6">
              <div className="flex items-center gap-3 bg-surface-container-lowest px-6 py-3 rounded-md border border-outline-variant shadow-sm">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span className="label-sm font-black text-primary uppercase tracking-widest">Conventionné Secteur 1</span>
              </div>
              <div className="flex items-center gap-3 bg-surface-container-lowest px-6 py-3 rounded-md border border-outline-variant shadow-sm">
                <CreditCard className="w-5 h-5 text-primary" />
                <span className="label-sm font-black text-primary uppercase tracking-widest">Tiers-Payant Partiel / Total</span>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Content */}
        <section className="py-24 bg-surface">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {categories.map((category, idx) => (
                <motion.div 
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-surface-container-low border border-outline-variant rounded-md overflow-hidden flex flex-col h-full"
                >
                  <div className="p-8 border-b border-outline-variant bg-surface-container-lowest">
                    <category.icon className="w-8 h-8 text-secondary mb-4" />
                    <h3 className="headline-sm text-primary mb-2 uppercase tracking-tight">{category.title}</h3>
                    <p className="body-sm text-on-surface-variant opacity-70 font-medium italic">{category.subtitle}</p>
                  </div>
                  
                  <div className="p-0 flex-grow">
                    {category.items.map((item, i) => (
                      <div 
                        key={i} 
                        className={`flex items-center justify-between p-6 ${i !== category.items.length - 1 ? 'border-b border-outline-variant/30' : ''} hover:bg-surface-container-highest/50 transition-colors cursor-default`}
                      >
                        <div>
                          <p className="title-sm text-primary font-bold mb-0.5">{item.name}</p>
                          <p className="label-xs text-on-surface-variant opacity-60 font-medium italic">{item.detail}</p>
                        </div>
                        <div className="text-right">
                          <p className="title-md text-primary font-black tracking-tight">{item.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-6 bg-surface-container-lowest border-t border-outline-variant">
                    <Link to="/rendez-vous" className="w-full py-4 bg-primary text-on-primary label-sm font-black uppercase tracking-widest rounded-md hover:bg-primary-container transition-all flex items-center justify-center gap-2">
                       Prendre RDV
                       <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Informative Section */}
        <section className="py-24 bg-surface-container-low border-y border-outline-variant">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-surface-container-lowest border border-outline-variant p-10 lg:p-16 rounded-md shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 text-secondary opacity-5">
                  <Info size={120} strokeWidth={1} />
               </div>
               
               <div className="relative z-10">
                 <h2 className="headline-md text-primary mb-8 uppercase tracking-tighter text-center">Engagement de Transparence</h2>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                    <div className="flex gap-4">
                       <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center border border-outline-variant">
                          <Check className="w-4 h-4 text-secondary" />
                       </div>
                       <div>
                          <p className="title-sm text-primary font-bold mb-1">Devis Précis</p>
                          <p className="body-sm text-on-surface-variant opacity-70">Un devis écrit et détaillé vous est remis systématiquement avant tout acte non remboursable.</p>
                       </div>
                    </div>
                    <div className="flex gap-4">
                       <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center border border-outline-variant">
                          <Check className="w-4 h-4 text-secondary" />
                       </div>
                       <div>
                          <p className="title-sm text-primary font-bold mb-1">Tous Réseaux Mutuelles</p>
                          <p className="body-sm text-on-surface-variant opacity-70">Nous sommes partenaires de la majorité des mutuelles pour faciliter vos remboursements.</p>
                       </div>
                    </div>
                    <div className="flex gap-4">
                       <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center border border-outline-variant">
                          <Check className="w-4 h-4 text-secondary" />
                       </div>
                       <div>
                          <p className="title-sm text-primary font-bold mb-1">CMU / AME</p>
                          <p className="body-sm text-on-surface-variant opacity-70">Le cabinet accepte les bénéficiaires de la CMU et de l'AME sans dépassement d'honoraires.</p>
                       </div>
                    </div>
                    <div className="flex gap-4">
                       <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center border border-outline-variant">
                          <Check className="w-4 h-4 text-secondary" />
                       </div>
                       <div>
                          <p className="title-sm text-primary font-bold mb-1">Étude de Cas</p>
                          <p className="body-sm text-on-surface-variant opacity-70">Nous adaptons nos plans de traitement à votre budget tout en garantissant la qualité clinique.</p>
                       </div>
                    </div>
                 </div>

                 <div className="bg-surface-container-low p-6 rounded-md border border-outline-variant text-center">
                    <p className="body-sm font-medium text-primary italic mb-0">
                      "Votre santé dentaire ne doit pas être un obstacle financier. Discutons ensemble des solutions de financement adaptées."
                    </p>
                 </div>
               </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 text-center bg-surface">
           <div className="max-w-2xl mx-auto px-4">
              <h2 className="headline-lg text-primary mb-6 uppercase tracking-tighter">Prêt pour votre bilan ?</h2>
              <p className="body-md text-on-surface-variant mb-10 opacity-70 italic font-medium">
                Planifiez votre consultation dès aujourd'hui et obtenez une vision claire de votre plan de traitement.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link 
                  to="/rendez-vous"
                  className="bg-primary text-on-primary px-10 py-5 rounded-md label-md font-black uppercase tracking-widest hover:bg-primary-container transition-all flex items-center gap-3 w-full sm:w-auto justify-center"
                >
                  <Calendar className="w-5 h-5" />
                  Réserver en ligne
                </Link>
                <a 
                  href="tel:0478685555"
                  className="border-2 border-primary text-primary px-10 py-5 rounded-md label-md font-black uppercase tracking-widest hover:bg-primary/5 transition-all w-full sm:w-auto justify-center flex items-center"
                >
                  04 78 68 55 55
                </a>
              </div>
           </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Tarifs;
