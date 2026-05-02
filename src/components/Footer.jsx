import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer = ({ minimal = false }) => {
  if (minimal) {
    return (
      <footer className="bg-surface text-primary py-12 border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <p className="font-bold text-lg mb-1 uppercase tracking-tight">Centre Dentaire Lyon 3 Saxe</p>
              <p className="label-sm text-on-surface-variant tracking-tight uppercase opacity-70">
                © 2024 CENTRE DENTAIRE LYON 3 SAXE — EXPERTISE CLINIQUE & URGENCES DENTAIRES
              </p>
            </div>
            <div className="flex flex-col items-center md:items-end gap-2 label-sm text-on-surface-variant uppercase tracking-widest">
              <div className="flex gap-6">
                <a href="#" className="hover:text-primary transition-colors">Mentions Légales</a>
                <a href="#" className="hover:text-primary transition-colors">Confidentialité</a>
                <a href="#" className="hover:text-primary transition-colors">Honoraires</a>
              </div>
              <a href="#" className="hover:text-primary transition-colors mt-1">Plan du site</a>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-primary text-on-primary pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex flex-col mb-6">
              <span className="font-bold text-lg leading-tight uppercase tracking-tight">CENTRE DENTAIRE LYON 3 SAXE</span>
              <span className="text-on-primary-container text-xs font-medium uppercase tracking-wider opacity-80">Expertise Clinique & Soins</span>
            </div>
            <p className="text-on-primary/70 body-md mb-8">
              Expertise en implantologie, esthétique et soins dentaires complets au centre de Lyon.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-on-primary/10 flex items-center justify-center hover:bg-on-primary/20 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-on-primary/10 flex items-center justify-center hover:bg-on-primary/20 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-on-primary/10 flex items-center justify-center hover:bg-on-primary/20 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-lg tracking-tight">Services</h4>
            <ul className="space-y-4 text-on-primary/70 body-md">
              <li><a href="#" className="hover:text-on-primary transition-colors">Implants Dentaires</a></li>
              <li><a href="#" className="hover:text-on-primary transition-colors">Blanchiment</a></li>
              <li><a href="#" className="hover:text-on-primary transition-colors">Orthodontie</a></li>
              <li><a href="#" className="hover:text-on-primary transition-colors">Soins Enfants</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-lg tracking-tight">Liens Utiles</h4>
            <ul className="space-y-4 text-on-primary/70 body-md">
              <li><a href="#" className="hover:text-on-primary transition-colors text-secondary font-bold">Urgences</a></li>
              <li><a href="#" className="hover:text-on-primary transition-colors">Honoraires légaux</a></li>
              <li><a href="#" className="hover:text-on-primary transition-colors">Confidentialité</a></li>
              <li><a href="#" className="hover:text-on-primary transition-colors">Plan du site</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-lg tracking-tight">Contact</h4>
            <ul className="space-y-4 text-on-primary/70 body-md">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-on-primary-container" /> 04 72 61 00 00
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-on-primary-container" /> contact@dentaire-saxe.fr
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-on-primary-container shrink-0" /> 15A Av. de Saxe, 69003 Lyon
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-on-primary/10 text-center label-sm text-on-primary/50">
          © 2024 Centre Dentaire Lyon 3 Saxe · Expertise Clinique & Soins Dentaires
        </div>
      </div>
    </footer>
  );
};

export default Footer;
