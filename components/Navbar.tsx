import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, FileText, Briefcase, User, LogOut } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  
  // Mock auth state for UI demonstration
  const isLoggedIn = location.pathname !== '/' && location.pathname !== '/login' && location.pathname !== '/register';

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: <User size={18} /> },
    { name: 'Criar CV', path: '/create', icon: <FileText size={18} /> },
    { name: 'Vagas', path: '/jobs', icon: <Briefcase size={18} /> },
  ];

  return (
    <nav className="bg-white shadow-sm border-b border-slate-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                <FileText className="text-white" size={20} />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">CV Joven AI</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      location.pathname === link.path
                        ? 'text-brand-600 bg-brand-50'
                        : 'text-slate-600 hover:text-brand-600 hover:bg-slate-50'
                    }`}
                  >
                    {link.icon}
                    {link.name}
                  </Link>
                ))}
                <button 
                  onClick={() => window.location.href = '/'}
                  className="ml-4 flex items-center gap-2 text-sm text-red-500 hover:text-red-700 font-medium"
                >
                  <LogOut size={18} />
                  Sair
                </button>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login" className="text-slate-600 hover:text-brand-600 font-medium text-sm">Entrar</Link>
                <Link to="/register" className="bg-brand-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-brand-700 transition-all shadow-md hover:shadow-lg">
                  Criar Conta Grátis
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {isLoggedIn ? (
              <>
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:text-brand-600 hover:bg-slate-50"
                  >
                    {link.icon}
                    {link.name}
                  </Link>
                ))}
              </>
            ) : (
              <div className="flex flex-col gap-2 p-2">
                <Link to="/login" onClick={() => setIsOpen(false)} className="w-full text-center py-2 text-slate-600 font-medium">Entrar</Link>
                <Link to="/register" onClick={() => setIsOpen(false)} className="w-full text-center py-2 bg-brand-600 text-white rounded-lg font-medium">Começar Agora</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;