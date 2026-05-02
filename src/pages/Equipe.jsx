import React from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import { GraduationCap, Microscope, Heart, Link2, Calendar, Mail } from 'lucide-react';
import { motion } from 'motion/react';

const Equipe = () => {
  const team = [
    {
      name: "Dr. Antoine Bernard",
      specialty: "CHIRURGIEN-DENTISTE SENIOR",
      description: "Spécialiste en implantologie et réhabilitation prothétique complexe avec une approche mini-invasive.",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=800",
    },
    {
      name: "Dr. Sarah Lefebvre",
      specialty: "CHIRURGIEN-DENTISTE",
      description: "Experte en dentisterie esthétique et soins conservateurs, dédiée au confort et à la sérénité des patients.",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=800",
    },
    {
      name: "Dr. Marc Dubois",
      specialty: "ORTHODONTISTE",
      description: "Spécialisé en alignement dentaire par gouttières invisibles et orthodontie fonctionnelle pour adultes et enfants.",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800",
    }
  ];

  const values = [
    {
      icon: <GraduationCap className="w-6 h-6" />,
      title: "Formation continue",
      description: "Nos praticiens se forment mensuellement aux nouvelles techniques cliniques."
    },
    {
      icon: <Microscope className="w-6 h-6" />,
      title: "Équipement dernière génération",
      description: "Scanner 3D et outils numériques pour une précision chirurgicale absolue."
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Accueil chaleureux",
      description: "Une équipe administrative à votre écoute pour un parcours de soin sans stress."
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Navbar />

      <main className="pt-20">
        {/* Section 1: Hero */}
        <section className="bg-surface-container-low py-24 text-center border-b border-outline-variant">
          <div className="max-w-4xl mx-auto px-4">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="headline-xl text-primary mb-6"
            >
              Rencontrez Notre Équipe
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="body-lg text-on-surface-variant max-w-2xl mx-auto"
            >
              Des chirurgiens-dentistes passionnés, à votre écoute depuis plus de 20 ans pour vous offrir des soins d'excellence dans un cadre bienveillant.
            </motion.p>
          </div>
        </section>

        {/* Section 2: Team Cards */}
        <section className="py-24 bg-surface-container-lowest">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((member, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -10 }}
                  className="bg-surface-container-lowest rounded-lg overflow-hidden border border-outline-variant shadow-lg surface-shadow transition-all duration-300 flex flex-col"
                >
                  <div className="w-full h-80 bg-surface-container-high relative overflow-hidden">
                    <img 
                      src={member.image} 
                      alt={`Portrait de ${member.name}`}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-8 relative flex-1">
                    <button className="absolute top-8 right-8 text-outline hover:text-primary transition-colors">
                      <Link2 className="w-5 h-5" />
                    </button>
                    <h3 className="headline-md text-primary mb-2 font-bold">{member.name}</h3>
                    <p className="label-sm text-secondary uppercase tracking-widest mb-4 font-bold">
                      {member.specialty}
                    </p>
                    <p className="body-md text-on-surface-variant leading-relaxed opacity-80">
                      {member.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Values */}
        <section className="py-24 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, idx) => (
                <div 
                  key={idx}
                  className="bg-surface-container-lowest p-10 rounded-md shadow-md border border-outline-variant text-center flex flex-col items-center hover:shadow-lg transition-all hover:-translate-y-1"
                >
                  <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center text-primary mb-6 shadow-inner">
                    {value.icon}
                  </div>
                  <h3 className="headline-sm text-primary mb-4 font-bold">{value.title}</h3>
                  <p className="body-md text-on-surface-variant leading-relaxed opacity-80">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: CTA Banner */}
        <section className="py-24 px-4 sm:px-8 bg-surface-container-lowest">
          <div className="max-w-7xl mx-auto bg-primary rounded-lg py-20 px-8 text-center text-on-primary relative overflow-hidden group shadow-2xl surface-shadow">
            {/* Decorative pattern/dots */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
            
            <motion.h2 
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              className="headline-lg mb-10 relative z-10 text-on-primary"
            >
              Prenez rendez-vous avec notre équipe.
            </motion.h2>
            <div className="flex flex-col sm:flex-row gap-6 justify-center relative z-10">
              <Link to="/rendez-vous" className="bg-surface-container-lowest text-primary px-10 py-4 rounded-md font-bold hover:bg-on-primary-fixed-variant transition-all transform hover:scale-105 label-sm inline-block">
                Prendre RDV
              </Link>
              <button className="border-2 border-on-primary/30 text-on-primary px-10 py-4 rounded-md font-bold hover:bg-on-primary/10 transition-all transform hover:scale-105 label-sm">
                Nous Contacter
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer minimal={true} />
    </div>
  );
};

export default Equipe;
