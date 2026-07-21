import React, { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Image as ImageIcon, Settings, LogOut, Menu, X } from 'lucide-react';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';

interface AdminLayoutProps {
  children: React.ReactNode;
  title: string;
}

export default function AdminLayout({ children, title }: AdminLayoutProps) {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/admin/login');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Portfolio', path: '/admin/portfolio', icon: ImageIcon },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-brand-beige text-brand-charcoal font-sans">
      {/* Mobile Top Header */}
      <header className="md:hidden bg-brand-charcoal text-brand-ivory px-6 py-4 flex items-center justify-between border-b border-brand-gold/15">
        <span className="font-serif tracking-[0.2em] text-xs uppercase text-brand-gold font-semibold">
          Studio Admin
        </span>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="text-brand-ivory cursor-pointer">
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-brand-charcoal text-brand-ivory flex flex-col justify-between p-6 transform transition-transform duration-300 border-r border-brand-gold/10
        md:translate-x-0 md:static md:h-screen
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="space-y-12">
          {/* Header/Logo */}
          <div>
            <span className="text-[10px] tracking-[0.4em] uppercase text-brand-gold/60 font-semibold block mb-2">
              PhotographyWorlds
            </span>
            <h1 className="font-serif text-2xl tracking-[0.1em] text-brand-ivory uppercase leading-none font-light">
              Concierge
            </h1>
            <div className="w-12 h-[1px] bg-brand-gold/40 mt-4" />
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => `
                    flex items-center gap-4 px-4 py-3 text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 rounded-none
                    ${isActive 
                      ? 'bg-brand-gold/10 text-brand-gold border-l-2 border-brand-gold font-semibold' 
                      : 'text-brand-ivory/65 hover:text-brand-ivory hover:bg-brand-dark-gray/30'}
                  `}
                >
                  <Icon size={14} className="stroke-[1.5]" />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Footer / Logout */}
        <div className="pt-6 border-t border-brand-gold/10">
          <button
            onClick={handleLogout}
            className="flex items-center gap-4 w-full px-4 py-3 text-xs uppercase tracking-[0.2em] font-medium text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-all duration-300 rounded-none cursor-pointer text-left"
          >
            <LogOut size={14} className="stroke-[1.5]" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow p-6 md:p-12 overflow-y-auto md:h-screen">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-10 pb-4 border-b border-brand-charcoal/10">
          <h2 className="font-serif text-2xl md:text-3xl text-brand-charcoal uppercase tracking-wider font-light">
            {title}
          </h2>
          <div className="hidden md:flex items-center gap-2.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
            <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-brand-charcoal/40 font-medium">
              Console Connected
            </span>
          </div>
        </div>

        {children}
      </main>
      
      {/* Overlay for mobile side menu */}
      {mobileOpen && (
        <div 
          onClick={() => setMobileOpen(false)} 
          className="fixed inset-0 z-40 bg-brand-charcoal/40 md:hidden"
        />
      )}
    </div>
  );
}
