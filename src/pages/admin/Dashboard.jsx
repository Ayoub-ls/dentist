import React, { useState } from 'react';
import { 
  Users, 
  Calendar, 
  Clock, 
  CheckCircle, 
  XCircle, 
  MoreVertical,
  Search,
  Filter
} from 'lucide-react';
import { motion } from 'motion/react';

const mockAppointments = [
  { id: 1, patient: 'Jean Dupont', date: '15 Mai 2024', time: '09:00', doctor: 'Dr. Antoine Bernard', motif: 'Bilan complet', status: 'Confirmé' },
  { id: 2, patient: 'Marie Curie', date: '15 Mai 2024', time: '10:30', doctor: 'Dr. Sarah Lefebvre', motif: 'Détartrage', status: 'En attente' },
  { id: 3, patient: 'Albert Einstein', date: '16 Mai 2024', time: '14:00', doctor: 'Dr. Marc Dubois', motif: 'Urgence dentaire', status: 'Confirmé' },
  { id: 4, patient: 'Isaac Newton', date: '16 Mai 2024', time: '15:30', doctor: 'Dr. Antoine Bernard', motif: 'Consultation Implant', status: 'Annulé' },
  { id: 5, patient: 'Ada Lovelace', date: '17 Mai 2024', time: '11:00', doctor: 'Dr. Sarah Lefebvre', motif: 'Consultation Esthétique', status: 'En attente' },
];

const AdminDashboard = () => {
  const [appointments, setAppointments] = useState(mockAppointments);

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Confirmé':
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-black uppercase tracking-widest"><CheckCircle className="w-3 h-3" /> {status}</span>;
      case 'En attente':
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-black uppercase tracking-widest"><Clock className="w-3 h-3" /> {status}</span>;
      case 'Annulé':
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-black uppercase tracking-widest"><XCircle className="w-3 h-3" /> {status}</span>;
      default:
        return <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-black uppercase tracking-widest">{status}</span>;
    }
  };

  const handleAction = (id, newStatus) => {
    setAppointments(appointments.map(app => app.id === id ? { ...app, status: newStatus } : app));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="headline-md text-primary tracking-tight uppercase">Tableau de Bord</h1>
          <p className="body-sm text-on-surface-variant font-medium mt-1">Aperçu de l'activité du cabinet.</p>
        </div>
        <button className="bg-primary text-on-primary px-4 py-2 rounded-md font-bold text-sm shadow-md hover:bg-primary-container transition-colors">
          + Nouveau RDV
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-surface-container-lowest p-6 rounded-lg border border-outline-variant shadow-sm flex items-center justify-between">
          <div>
            <p className="label-xs text-on-surface-variant font-black uppercase tracking-widest mb-1">RDV du jour</p>
            <p className="headline-lg text-primary">12</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <Calendar className="w-6 h-6" />
          </div>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-surface-container-lowest p-6 rounded-lg border border-outline-variant shadow-sm flex items-center justify-between">
          <div>
            <p className="label-xs text-on-surface-variant font-black uppercase tracking-widest mb-1">En attente</p>
            <p className="headline-lg text-amber-600">5</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
            <Clock className="w-6 h-6" />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-surface-container-lowest p-6 rounded-lg border border-outline-variant shadow-sm flex items-center justify-between">
          <div>
            <p className="label-xs text-on-surface-variant font-black uppercase tracking-widest mb-1">Nouveaux Patients</p>
            <p className="headline-lg text-primary">8</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <Users className="w-6 h-6" />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-surface-container-lowest p-6 rounded-lg border border-outline-variant shadow-sm flex items-center justify-between">
          <div>
            <p className="label-xs text-on-surface-variant font-black uppercase tracking-widest mb-1">Taux de présence</p>
            <p className="headline-lg text-emerald-600">94%</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
            <CheckCircle className="w-6 h-6" />
          </div>
        </motion.div>
      </div>

      {/* Appointments Table */}
      <div className="bg-surface-container-lowest rounded-lg border border-outline-variant shadow-sm overflow-hidden mt-8">
        <div className="p-4 sm:p-6 border-b border-outline-variant flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-surface-container-low">
          <h2 className="headline-sm text-primary font-bold uppercase tracking-tight">Prochains Rendez-vous</h2>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none">
              <Search className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Rechercher un patient..." 
                className="pl-9 pr-4 py-2 w-full sm:w-64 rounded-md border border-outline-variant bg-surface focus:outline-none focus:border-primary text-sm font-medium"
              />
            </div>
            <button className="p-2 border border-outline-variant rounded-md text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left whitespace-nowrap">
            <thead className="bg-surface-container-lowest border-b border-outline-variant">
              <tr>
                <th className="px-6 py-4 label-xs font-black text-on-surface-variant uppercase tracking-widest">Patient</th>
                <th className="px-6 py-4 label-xs font-black text-on-surface-variant uppercase tracking-widest">Date & Heure</th>
                <th className="px-6 py-4 label-xs font-black text-on-surface-variant uppercase tracking-widest">Praticien</th>
                <th className="px-6 py-4 label-xs font-black text-on-surface-variant uppercase tracking-widest">Motif</th>
                <th className="px-6 py-4 label-xs font-black text-on-surface-variant uppercase tracking-widest">Statut</th>
                <th className="px-6 py-4 label-xs font-black text-on-surface-variant uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {appointments.map((app) => (
                <tr key={app.id} className="hover:bg-surface-container transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-primary">{app.patient}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-on-surface-variant">{app.date}</div>
                    <div className="text-sm font-bold text-primary">{app.time}</div>
                  </td>
                  <td className="px-6 py-4 font-medium text-on-surface-variant">
                    {app.doctor}
                  </td>
                  <td className="px-6 py-4 font-medium text-on-surface-variant">
                    {app.motif}
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(app.status)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      {app.status === 'En attente' && (
                        <>
                          <button 
                            onClick={() => handleAction(app.id, 'Confirmé')}
                            className="p-1.5 rounded-md text-emerald-600 hover:bg-emerald-50 transition-colors"
                            title="Confirmer"
                          >
                            <CheckCircle className="w-5 h-5" />
                          </button>
                          <button 
                            onClick={() => handleAction(app.id, 'Annulé')}
                            className="p-1.5 rounded-md text-rose-600 hover:bg-rose-50 transition-colors"
                            title="Annuler"
                          >
                            <XCircle className="w-5 h-5" />
                          </button>
                        </>
                      )}
                      <button className="p-1.5 rounded-md text-on-surface-variant hover:text-primary transition-colors hover:bg-surface-container-high">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination placeholder */}
        <div className="p-4 border-t border-outline-variant flex items-center justify-between bg-surface-container-lowest">
          <span className="text-sm text-on-surface-variant font-medium">Affichage 1 à 5 sur 12 rendez-vous</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-outline-variant rounded-md text-on-surface-variant disabled:opacity-50">Préc</button>
            <button className="px-3 py-1 border border-primary bg-primary text-on-primary rounded-md font-bold">1</button>
            <button className="px-3 py-1 border border-outline-variant rounded-md text-on-surface-variant">2</button>
            <button className="px-3 py-1 border border-outline-variant rounded-md text-on-surface-variant">Suiv</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
