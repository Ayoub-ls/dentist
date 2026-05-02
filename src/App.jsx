import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Urgence from './pages/Urgence';
import Equipe from './pages/Equipe';
import Esthetique from './pages/Esthetique';
import Implants from './pages/Implants';
import Cabinet from './pages/Cabinet';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import RendezVous from './pages/RendezVous';
import Tarifs from './pages/Tarifs';
import AdminLayout from './layouts/AdminLayout';
import AdminDashboard from './pages/admin/Dashboard';

// Placeholder components for other routes
const PlaceholderPage = ({ name }) => (
  <div className="pt-32 pb-24 text-center">
    <h1 className="text-4xl font-bold text-[#002B5B] mb-4">{name}</h1>
    <p className="text-gray-500">Cette page est en cours de construction.</p>
  </div>
);

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-white font-sans antialiased text-[#1A1A1A]">
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/urgence" element={<Urgence />} />
            <Route path="/equipe" element={<Equipe />} />
            <Route path="/cabinet" element={<Cabinet />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/tarifs" element={<Tarifs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/rendez-vous" element={<RendezVous />} />
            <Route path="/soins/esthétique-&-sourire" element={<Esthetique />} />
            <Route path="/soins/implants-dentaires" element={<Implants />} />
            <Route path="/soins/:id" element={<PlaceholderPage name="Nos Soins Spécialisés" />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="appointments" element={<PlaceholderPage name="Gestion des Rendez-vous" />} />
              <Route path="patients" element={<PlaceholderPage name="Dossiers Patients" />} />
              <Route path="settings" element={<PlaceholderPage name="Paramètres du Cabinet" />} />
            </Route>
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
