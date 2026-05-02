import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Phone, Calendar } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = ({ topBanner, customLinks }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const defaultLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'L\'Équipe', path: '/equipe' },
    { name: 'Le Cabinet', path: '/cabinet' },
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
    { name: 'Tarifs', path: '/tarifs' },
    { name: 'Contact', path: '/contact' },
    { name: 'Blog', path: '/blog' },
  ];

  const navLinks = customLinks || defaultLinks;

  const isActive = (link) => {
    if (link.path !== '#' && location.pathname === link.path) return true;
    if (link.dropdown) {
      return link.dropdown.some(item => 
        location.pathname === `/soins/${item.toLowerCase().replace(/ /g, '-')}`
      );
    }
    return false;
  };

  const isDropdownItemActive = (item) => {
    return location.pathname === `/soins/${item.toLowerCase().replace(/ /g, '-')}`;
  };

  return (
    <header className="fixed w-full z-50">
      {topBanner}
      <nav className={`w-full transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-white py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Left: Logo */}
          <Link to="/" className="flex flex-col">
            <span className="text-primary font-bold text-lg leading-tight tracking-tight">CENTRE DENTAIRE LYON 3 SAXE</span>
            <span className="text-on-surface-variant text-xs font-medium uppercase tracking-wider">Expertise Clinique & Soins</span>
          </Link>

          {/* Center: Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <div 
                key={link.name} 
                className="relative group"
                onMouseEnter={() => link.dropdown && setShowDropdown(true)}
                onMouseLeave={() => link.dropdown && setShowDropdown(false)}
              >
                <Link
                  to={link.path}
                  className={`label-sm transition-colors hover:text-primary flex items-center gap-1 ${
                    isActive(link) 
                      ? `text-primary relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-0.5 ${link.name === 'Urgence' ? 'after:bg-secondary' : 'after:bg-primary'}` 
                      : 'text-on-surface-variant'
                  }`}
                >
                  {link.name}
                  {link.dropdown && <ChevronDown className="w-4 h-4" />}
                </Link>

                {link.dropdown && (
                  <AnimatePresence>
                    {showDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-full left-0 w-56 bg-surface-container-lowest shadow-xl border border-outline-variant mt-2 rounded-md py-2 overflow-hidden"
                      >
                        {link.dropdown.map((item) => (
                          <Link
                            key={item}
                            to={`/soins/${item.toLowerCase().replace(/ /g, '-')}`}
                            className={`block px-4 py-2 label-sm transition-colors hover:bg-surface-container-low hover:text-primary ${
                              isDropdownItemActive(item) ? 'bg-surface-container-low text-primary font-bold' : 'text-on-surface'
                            }`}
                          >
                            {item}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </div>

          {/* Right: Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link 
              to="/urgence" 
              className="border border-secondary text-secondary px-5 py-2.5 rounded-full label-sm hover:bg-secondary/5 transition-all"
            >
              Urgence
            </Link>
            <Link to="/rendez-vous" className="bg-primary text-on-primary px-5 py-2.5 rounded-full label-sm flex items-center gap-2 hover:bg-primary-container transition-colors">
              <Calendar className="w-4 h-4" />
              Prendre RDV
            </Link>
          </div>

          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-on-surface-variant hover:text-primary transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-outline-variant overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <div key={link.name}>
                  {link.dropdown ? (
                    <div className="py-2">
                      <p className="label-sm font-black text-primary px-3 uppercase tracking-tight">{link.name}</p>
                      <div className="pl-6 mt-1 space-y-1">
                        {link.dropdown.map((item) => (
                          <Link
                            key={item}
                            to={`/soins/${item.toLowerCase().replace(/ /g, '-')}`}
                            className="block py-2 label-sm text-on-surface-variant hover:text-primary transition-colors uppercase tracking-tight"
                            onClick={() => setIsOpen(false)}
                          >
                            {item}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      to={link.path}
                      className="block px-3 py-3 label-sm font-bold text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-all uppercase tracking-tight"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
              <div className="pt-4 border-t border-outline-variant">
                <Link to="/rendez-vous" onClick={() => setIsOpen(false)} className="w-full bg-primary text-on-primary px-5 py-4 rounded-md label-sm font-black flex items-center justify-center gap-2 uppercase tracking-widest shadow-lg">
                  <Calendar className="w-5 h-5 text-secondary" />
                  Prendre RDV
                </Link>
                <div className="mt-4 flex items-center justify-center gap-2 text-primary font-black label-sm uppercase tracking-tight">
                  <Phone className="w-5 h-5 text-secondary" />
                  04 78 68 55 55
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
    </header>
  );
};

export default Navbar;
