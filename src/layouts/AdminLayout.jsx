import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Settings, 
  LogOut,
  Menu,
  X,
  Bell
} from 'lucide-react';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Tableau de bord', href: '/admin', icon: LayoutDashboard },
    { name: 'Rendez-vous', href: '/admin/appointments', icon: Calendar },
    { name: 'Patients', href: '/admin/patients', icon: Users },
    { name: 'Paramètres', href: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-surface-container-lowest font-sans">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-on-surface/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-surface-container-low border-r border-outline-variant transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col`}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-outline-variant bg-surface-container-low">
          <Link to="/admin" className="text-xl font-black text-primary tracking-tight uppercase">
            Admin <span className="text-secondary">Saxe</span>
          </Link>
          <button className="lg:hidden text-on-surface-variant" onClick={() => setSidebarOpen(false)}>
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href || (item.href !== '/admin' && location.pathname.startsWith(item.href) && item.href !== '/admin');
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-md transition-colors font-bold label-sm uppercase tracking-widest ${
                  isActive 
                    ? 'bg-primary text-on-primary shadow-md' 
                    : 'text-on-surface-variant hover:bg-surface-container hover:text-primary'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-outline-variant">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-md transition-colors font-bold label-sm uppercase tracking-widest text-on-surface-variant hover:bg-surface-container hover:text-primary"
          >
            <LogOut className="w-5 h-5" />
            Retour au site
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen lg:pl-64 absolute inset-0">
        {/* Top Navbar */}
        <header className="h-16 bg-surface border-b border-outline-variant flex items-center justify-between px-4 sm:px-6 lg:px-8 shadow-sm">
          <button 
            className="lg:hidden text-on-surface-variant hover:text-primary transition-colors"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="flex items-center justify-end w-full gap-4">
            <button className="relative p-2 text-on-surface-variant hover:text-primary transition-colors rounded-full hover:bg-surface-container-high">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-secondary rounded-full border-2 border-surface"></span>
            </button>
            <div className="flex items-center gap-3 border-l border-outline-variant pl-4">
              <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-sm">
                AD
              </div>
              <span className="hidden sm:block text-sm font-bold text-primary uppercase tracking-tight">Administrateur</span>
            </div>
          </div>
        </header>

        {/* Main Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto bg-surface-container-lowest">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
