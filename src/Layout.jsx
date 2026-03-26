import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom'; // Importamos Outlet y useLocation
import { createPageUrl } from '@/utils';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navigation = [
  { name: 'Inicio', page: '' }, // Ojo: Home suele ser ruta vacía o '/'
  { name: 'Tenis', page: 'tenis' },
  { name: 'Pádel', page: 'padel' },
  { name: 'Contacto', page: 'contacto' },
  { name: 'Plazas', page: 'plazas' },
];

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  // Hook para saber en qué URL estamos automáticamente
  const location = useLocation(); 
  const currentPath = location.pathname.replace('/', ''); // Limpiamos la barra para comparar

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cerrar menú al cambiar de página
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Lógica para saber si estamos en Home (ruta raíz)
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      {/* Estilos globales inyectados */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');
        
        .font-playfair {
          font-family: 'Playfair Display', serif;
        }
        
        body {
          font-family: 'Inter', sans-serif;
        }
      `}</style>

      {/* Navigation */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled || !isHome
            ? 'bg-white/95 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.06)]'
            : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20 md:h-24">
            {/* Logo */}
            <Link 
              to="/" 
              className="relative z-10"
            >
              <span className={`font-playfair text-2xl font-bold tracking-tight transition-colors duration-300 ${
                isScrolled || !isHome ? 'text-[#1C1917]' : 'text-white'
              }`}>
                BOLADESET
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-10">
              {navigation.map((item) => {
                // Lógica para saber si el link está activo
                const isActive = location.pathname === `/${item.page}`;
                
                return (
                  <Link
                    key={item.name}
                    to={`/${item.page}`}
                    className={`text-sm tracking-wide transition-colors duration-300 ${
                      isActive
                        ? isScrolled || !isHome
                          ? 'text-[#14532D] font-medium'
                          : 'text-white font-medium'
                        : isScrolled || !isHome
                        ? 'text-[#1C1917]/70 hover:text-[#14532D]'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
              
              <a
                href="tel:627974236"
                className={`flex items-center gap-2 text-sm px-5 py-2.5 rounded-full border transition-all duration-300 ${
                  isScrolled || !isHome
                    ? 'border-[#14532D] text-[#14532D] hover:bg-[#14532D] hover:text-white'
                    : 'border-white/50 text-white hover:bg-white hover:text-[#1C1917]'
                }`}
              >
                <Phone className="w-4 h-4" />
                627 974 236
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden relative z-10 p-2 transition-colors ${
                isScrolled || !isHome ? 'text-[#1C1917]' : 'text-white'
              }`}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-[#1C1917]/10"
            >
              <div className="px-6 py-6 space-y-4">
                {navigation.map((item) => {
                   const isActive = location.pathname === `/${item.page}`;
                   return (
                    <Link
                      key={item.name}
                      to={`/${item.page}`}
                      className={`block py-2 text-lg ${
                        isActive
                          ? 'text-[#14532D] font-medium'
                          : 'text-[#1C1917]/70'
                      }`}
                    >
                      {item.name}
                    </Link>
                  )
                })}
                <a
                  href="tel:627974236"
                  className="flex items-center gap-2 py-2 text-[#14532D]"
                >
                  <Phone className="w-5 h-5" />
                  627 974 236
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content - AQUÍ ESTÁ EL CAMBIO CLAVE */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#1C1917] text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <span className="font-playfair text-2xl font-bold">BOLADESET</span>
              <p className="text-white/60 mt-4 max-w-md">
                Más de 30 años formando deportistas en el Centro Asturiano de Oviedo. 
                Escuelas de Tenis y Pádel con 8 profesores titulados.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-medium mb-4">Escuelas</h4>
              <div className="space-y-3">
                <Link to="/tenis" className="block text-white/60 hover:text-white transition-colors">
                  Tenis
                </Link>
                <Link to="/padel" className="block text-white/60 hover:text-white transition-colors">
                  Pádel
                </Link>
                <Link to="/contacto" className="block text-white/60 hover:text-white transition-colors">
                  Contacto
                </Link>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-medium mb-4">Contacto</h4>
              <div className="space-y-3 text-white/60">
                <p>Centro Asturiano de Oviedo</p>
                <a href="tel:627974236" className="block hover:text-white transition-colors">
                  627 974 236
                </a>
                <a href="mailto:escuelateniscao@gmail.com" className="block hover:text-white transition-colors text-sm">
                  escuelateniscao@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              © {new Date().getFullYear()} Boladeset. Todos los derechos reservados.
            </p>
            <p className="text-white/40 text-sm">
              Centro Asturiano de Oviedo
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}