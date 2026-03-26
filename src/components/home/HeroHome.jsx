import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function HeroHome() {
  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };

  return (
    // Hemos puesto bg-black para que si tarda en cargar, el fondo sea negro y no blanco
    <section className="relative h-screen w-full overflow-hidden bg-black">
      
      {/* --- FONDO DE VIDEO --- */}
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline // Vital para iOS
          // Sin atributo 'poster' como pediste
          className="w-full h-full object-cover absolute z-0"
        >
          {/* Asegúrate de que la ruta sea correcta */}
          <source src="/videos/boladeset.mp4" type="video/mp4" />
        </video>

        {/* Gradiente Oscuro (Overlay) para que el texto resalte */}
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
      </div>

      {/* --- CONTENIDO (Texto y Botones) --- */}
      <div className="relative z-20 h-full flex flex-col justify-center items-center text-center px-6 mt-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="max-w-7xl"
        >
          <span className="inline-block text-white/90 text-sm font-bold tracking-[0.3em] uppercase mb-6">
            Centro Asturiano de Oviedo
          </span>
          
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold font-playfair text-white leading-tight mb-8 tracking-tight drop-shadow-lg">
            Escuela de tenis y padel
          </h1>
          
          <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-medium drop-shadow-md">
            30 años formando deportistas en nuestras escuelas de Tenis y pádel con más de 800 alumnos y un equipo de 8 profesores titulados
          </p>

          <motion.button
            onClick={scrollToContent}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="inline-flex items-center gap-2 text-white border-2 border-white/30 px-8 py-4 rounded-full hover:bg-white hover:text-[#1C1917] transition-all duration-300 font-semibold backdrop-blur-sm"
          >
            Descubre nuestras escuelas
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}