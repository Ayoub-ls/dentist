import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Search, ChevronLeft, ChevronRight, Clock, Calendar, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState('Tous les articles');
  const [searchQuery, setSearchQuery] = useState('');
  const [email, setEmail] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const categories = [
    'Tous les articles',
    'Implants',
    'Orthodontie',
    'Esthétique',
    'Urgences',
    'Hygiène',
    'Enfants'
  ];

  const categoryConfigs = {
    'Implants': { bg: 'bg-blue-100', text: 'text-blue-700' },
    'Orthodontie': { bg: 'bg-purple-100', text: 'text-purple-700' },
    'Esthétique': { bg: 'bg-pink-100', text: 'text-pink-700' },
    'Urgences': { bg: 'bg-red-100', text: 'text-red-700' },
    'Hygiène': { bg: 'bg-green-100', text: 'text-green-700' },
    'Enfants': { bg: 'bg-orange-100', text: 'text-orange-700' },
    'Technologie': { bg: 'bg-teal-100', text: 'text-teal-700' }
  };

  const featuredArticle = {
    category: 'Implants',
    title: "Pourquoi choisir l'implant dentaire ?",
    excerpt: "Découvrez comment les implants dentaires offrent une solution durable et esthétique pour remplacer une ou plusieurs dents manquantes, tout en préservant votre capital osseux.",
    author: "Dr. Antoine Bernard",
    date: "12 Mai 2024",
    readTime: "6 min",
    initials: "AB",
    imgAlt: "Implant dentaire illustration 3D sur fond sombre"
  };

  const gridArticlesRow1 = [
    {
      category: 'Hygiène',
      title: "5 conseils pour une hygiène dentaire irréprochable",
      excerpt: "Au-delà du brossage, découvrez les gestes essentiels pour préserver votre sourire et éviter les complications à long terme.",
      author: "Dr. Sophie Baron",
      date: "10 Mai 2024",
      initials: "SB",
      imgAlt: "Teal abstract illustration for oral hygiene"
    },
    {
      category: 'Orthodontie',
      title: "L'orthodontie invisible pour adultes",
      excerpt: "Tout savoir sur les aligneurs transparents : confort, discrétion et efficacité pour corriger l'alignement de vos dents sans bagues.",
      author: "Dr. Marc Leroy",
      date: "08 Mai 2024",
      initials: "ML",
      imgAlt: "Teal bg with cartoon dentist illustration"
    },
    {
      category: 'Enfants',
      title: "La première visite chez le dentiste",
      excerpt: "Préparez votre enfant sereinement pour son premier rendez-vous de contrôle afin d'instaurer une relation de confiance dès le plus jeune âge.",
      author: "Dr. Antoine Bernard",
      date: "07 Mai 2024",
      initials: "AB",
      imgAlt: "Child character illustration for pediatric dentistry"
    }
  ];

  const gridArticlesRow2 = [
    {
      category: 'Esthétique',
      title: "Blanchiment dentaire : sécurité et résultats",
      excerpt: "Comprendre les différentes méthodes de blanchiment et pourquoi privilégier une solution professionnelle encadrée au cabinet.",
      author: "Dr. Sophie Baron",
      date: "28 Avril 2024",
      initials: "SB",
      imgAlt: "Portrait photo style for aesthetic dentistry"
    },
    {
      category: 'Urgences',
      title: "Que faire en cas d'urgence dentaire ?",
      excerpt: "Les bons réflexes à adopter face à une douleur aiguë, une dent cassée ou un traumatisme pour limiter les dégâts et être soigné rapidement.",
      author: "Dr. Marc Leroy",
      date: "22 Avril 2024",
      initials: "ML",
      imgAlt: "Character with speech bubble for dental emergencies"
    },
    {
      category: 'Technologie',
      title: "L'apport du scanner 3D en implantologie",
      excerpt: "Comment la précision du numérique transforme la planification et la réussite des chirurgies implantaires modernes.",
      author: "Dr. Antoine Bernard",
      date: "15 Avril 2024",
      initials: "AB",
      imgAlt: "Dark tech blue glow background for 3D scanner technology"
    }
  ];

  const handleSubscribe = () => {
    if (email) {
      alert(`Merci de vous être abonné avec : ${email}`);
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-24 lg:pt-32 pb-24 bg-surface">
        {/* Section 1: Hero */}
        <section className="bg-surface-container-low py-16 lg:py-24 border-b border-outline-variant text-center mb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="headline-xl text-primary mb-6 tracking-tighter uppercase"
            >
              Le Blog du Centre Dentaire
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="body-lg text-on-surface-variant mb-12 max-w-2xl mx-auto font-medium opacity-80"
            >
              Conseils, explications et actualités dentaires par notre équipe d'experts.
            </motion.p>
            
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-outline" />
              <input 
                type="text" 
                placeholder="Rechercher un sujet..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-6 py-4 rounded-md border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary transition-all shadow-sm label-sm placeholder:italic"
              />
            </div>
          </div>
        </section>

        {/* Section 2: Category Filter */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 overflow-x-auto">
          <div className="flex items-center justify-start lg:justify-center gap-3 min-w-max pb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-md text-xs font-black uppercase tracking-widest transition-all border ${
                  activeCategory === cat 
                  ? 'bg-primary text-on-primary border-primary shadow-md' 
                  : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:border-primary hover:text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Section 3: Featured Article */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-surface-container-lowest rounded-md border border-outline-variant shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 group h-auto lg:min-h-[450px]"
          >
            <div className="relative overflow-hidden bg-primary min-h-[300px]">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200" 
                alt={featuredArticle.imgAlt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-6 left-6">
                <span className={`px-4 py-1.5 rounded-md text-[10px] font-black uppercase tracking-widest bg-secondary text-on-secondary shadow-lg`}>
                  {featuredArticle.category}
                </span>
              </div>
            </div>
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <h2 className="headline-md text-primary mb-6 transition-colors group-hover:text-primary-container">
                {featuredArticle.title}
              </h2>
              <p className="body-md text-on-surface-variant mb-10 line-clamp-3 leading-relaxed opacity-80 font-medium">
                {featuredArticle.excerpt}
              </p>
              
              <div className="flex flex-wrap items-center gap-6 text-outline text-xs mb-10 font-black uppercase tracking-widest">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-[10px] border border-outline-variant">
                    {featuredArticle.initials}
                  </div>
                  <span className="text-primary">{featuredArticle.author}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-secondary" />
                  {featuredArticle.date}
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-secondary" />
                  {featuredArticle.readTime}
                </div>
              </div>
              
              <button className="bg-primary text-on-primary w-fit px-8 py-3.5 rounded-md font-bold flex items-center gap-2 hover:bg-primary-container transition-all shadow-lg label-sm uppercase tracking-widest">
                Lire l'article <ArrowRight className="w-5 h-5 text-secondary" />
              </button>
            </div>
          </motion.div>
        </section>

        {/* Section 4: Articles Grid Row 1 */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {gridArticlesRow1.map((article, idx) => (
            <motion.article 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-surface-container-lowest rounded-md border border-outline-variant shadow-md overflow-hidden flex flex-col hover:shadow-2xl transition-all duration-500 group"
            >
              <div className="h-52 overflow-hidden bg-surface-container relative">
                <img 
                  src={`https://images.unsplash.com/photo-1588776814546-1ffce47267a5?auto=format&fit=crop&q=80&w=600&sig=${idx}`} 
                  alt={article.imgAlt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-widest bg-primary text-on-primary border border-outline-variant shadow-md`}>
                    {article.category}
                  </span>
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="headline-sm text-primary mb-4 leading-tight group-hover:text-secondary transition-colors line-clamp-2 h-14 uppercase tracking-tight">
                  {article.title}
                </h3>
                <p className="body-sm text-on-surface-variant mb-8 line-clamp-3 leading-relaxed flex-grow opacity-70 font-medium">
                  {article.excerpt}
                </p>
                
                <div className="h-px bg-outline-variant w-full mb-6"></div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-[10px] border border-outline-variant">
                      {article.initials}
                    </div>
                    <div>
                      <p className="label-xs font-black text-primary uppercase tracking-tight">{article.author}</p>
                      <p className="text-[9px] text-outline font-black uppercase">{article.date}</p>
                    </div>
                  </div>
                  <button className="label-xs font-black text-primary hover:text-secondary transition-colors flex items-center gap-0.5 uppercase tracking-widest">
                    Lire la suite <ChevronRight className="w-3 h-3 text-secondary" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </section>

        {/* Section 5: Newsletter Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="bg-primary rounded-lg p-10 lg:p-16 border border-outline-variant flex flex-col lg:flex-row items-center justify-between gap-12 relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent"></div>
            
            <div className="relative z-10 text-center lg:text-left">
              <h3 className="headline-md text-on-primary mb-4 uppercase tracking-tight">Recevez nos conseils dentaires</h3>
              <p className="body-md text-on-primary/70 max-w-md font-medium leading-relaxed italic">
                Abonnez-vous à notre newsletter pour recevoir des astuces exclusives et les dernières actualités cliniques.
              </p>
            </div>
            
            <div className="relative z-10 w-full lg:w-auto">
              <div className="flex flex-col sm:flex-row items-center w-full max-w-md mx-auto group">
                <input 
                  type="email" 
                  placeholder="Votre adresse email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full sm:w-80 px-6 py-4 rounded-md sm:rounded-r-none sm:border-r-0 border border-outline-variant focus:outline-none focus:ring-2 focus:ring-secondary transition-all bg-surface-container-lowest label-sm uppercase tracking-tight italic"
                />
                <button 
                  onClick={handleSubscribe}
                  className="w-full sm:w-auto bg-secondary text-on-secondary px-10 py-4 rounded-md sm:rounded-l-none font-black hover:bg-secondary-container transition-all mt-4 sm:mt-0 active:scale-95 shadow-xl label-sm uppercase tracking-widest"
                >
                  S'abonner
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Articles Grid Row 2 */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {gridArticlesRow2.map((article, idx) => (
            <motion.article 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-surface-container-lowest rounded-md border border-outline-variant shadow-md overflow-hidden flex flex-col hover:shadow-2xl transition-all duration-500 group"
            >
              <div className="h-52 overflow-hidden bg-surface-container relative">
                <img 
                  src={`https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=600&sig=${idx + 10}`} 
                  alt={article.imgAlt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-widest bg-primary text-on-primary border border-outline-variant shadow-md`}>
                    {article.category}
                  </span>
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="headline-sm text-primary mb-4 leading-tight group-hover:text-secondary transition-colors line-clamp-2 h-14 uppercase tracking-tight">
                  {article.title}
                </h3>
                <p className="body-sm text-on-surface-variant mb-8 line-clamp-3 leading-relaxed flex-grow opacity-70 font-medium">
                  {article.excerpt}
                </p>
                
                <div className="h-px bg-outline-variant w-full mb-6"></div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-[10px] border border-outline-variant">
                      {article.initials}
                    </div>
                    <div>
                      <p className="label-xs font-black text-primary uppercase tracking-tight">{article.author}</p>
                      <p className="text-[9px] text-outline font-black uppercase">{article.date}</p>
                    </div>
                  </div>
                  <button className="label-xs font-black text-primary hover:text-secondary transition-colors flex items-center gap-0.5 uppercase tracking-widest">
                    Lire la suite <ChevronRight className="w-3 h-3 text-secondary" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </section>

        {/* Section 7: Pagination */}
        <section className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2">
            <button className="w-10 h-10 rounded-md border border-outline-variant flex items-center justify-center text-outline hover:border-primary hover:text-primary transition-all bg-surface-container-lowest">
              <ChevronLeft className="w-5 h-5" />
            </button>
            {[1, 2, 3].map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-10 h-10 rounded-md font-black text-xs transition-all border uppercase tracking-tight ${
                  currentPage === page 
                  ? 'bg-primary text-on-primary border-primary shadow-md' 
                  : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:border-primary hover:text-primary'
                }`}
              >
                {page}
              </button>
            ))}
            <span className="px-2 text-outline font-black">...</span>
            <button className="w-10 h-10 rounded-md border border-outline-variant flex items-center justify-center text-outline hover:border-primary hover:text-primary transition-all bg-surface-container-lowest">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </section>
      </main>

      <Footer minimal={true} />
    </div>
  );
};

export default Blog;
