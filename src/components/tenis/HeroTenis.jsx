import React from 'react';
import { motion } from 'framer-motion';

export default function HeroTenis() {
  return (
    <section className="relative h-[75vh] min-h-[600px] max-h-[800px] w-full overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <div className="absolute inset-0">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1542144582-1ba00456b5e3?w=1920&q=80"
          alt="Pista de tenis tierra batida"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-[#14532D]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center pt-16">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-3xl mx-auto text-center"
          >
            {/* Badge */}
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="inline-flex items-center gap-2 text-[#14532D] bg-white/95 backdrop-blur-md text-xs tracking-[0.25em] uppercase px-5 py-2.5 rounded-full mb-8 shadow-lg"
            >
              <span className="w-2 h-2 bg-[#14532D] rounded-full animate-pulse" />
              Centro Asturiano de Oviedo
            </motion.span>
            
            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="font-playfair text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-6"
            >
              Escuela de
              <span className="block mt-2 bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Tenis
              </span>
            </motion.h1>
            
            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="text-white/90 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl mx-auto"
            >
              Más de 600 alumnos aprenden y disfrutan del tenis con nosotros. 
              Formación de excelencia desde los 4 años hasta nivel avanzado.
            </motion.p>

            {/* Stats Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex flex-wrap gap-8 items-center justify-center"
            >
              <div className="flex items-center gap-5">
                <div className="w-px h-12 bg-white/30" />
                <div>
                  <div className="text-3xl font-bold text-white">+600</div>
                  <div className="text-sm text-white/70 tracking-wider uppercase">Alumnos</div>
                </div>
              </div>
              
              <div className="flex items-center gap-8">
                <div className="w-px h-12 bg-white/30" />
                <div>
                  <div className="text-3xl font-bold text-white">20+</div>
                  <div className="text-sm text-white/70 tracking-wider uppercase">Años</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-px h-12 bg-white/30" />
                <div>
                  <div className="text-3xl font-bold text-white">7</div>
                  <div className="text-sm text-white/70 tracking-wider uppercase">Días/Semana</div>
                </div>
                <div className="w-px h-12 bg-white/30" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

    </section>
  );
}