import React from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from '../shared/ScrollReveal';

import equipoImg from '../../img/equipoRafa.jpg';


export default function Equipo() {
  return (
    <section className="py-32 bg-[#1C1917] text-white relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#14532D]/20 via-transparent to-[#1E3A8A]/20" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header con diseño asimétrico */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
          <ScrollReveal>
            <div>
              <motion.h2 
                className="font-playfair text-6xl md:text-7xl leading-none mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                Nuestro
                <span className="block mt-2 text-[#14532D]">equipo</span>
              </motion.h2>
              
              <div className="w-24 h-1 bg-white mb-8" />
              
              <p className="text-xl text-white/70 leading-relaxed">
                Un grupo de profesionales apasionados por el deporte y comprometidos con 
                el desarrollo de cada alumno, desde los más pequeños hasta los jugadores más experimentados.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="flex flex-col justify-end h-full">
              <p className="text-lg text-white/60 leading-relaxed mb-12">
                Cada miembro de nuestro equipo aporta años de experiencia en competición y enseñanza. 
                Formación continua y pasión por lo que hacemos son nuestras señas de identidad.
              </p>

              {/* Stats en línea */}
              <div className="flex gap-16">
                <div>
                  <div className="text-5xl font-bold text-[#14532D] mb-2">8</div>
                  <div className="text-white/60 tracking-wide">Profesores de tenis</div>
                </div>
                <div>
                  <div className="text-5xl font-bold text-[#1E3A8A] mb-2">6</div>
                  <div className="text-white/60 tracking-wide">Profesores de pádel</div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Foto del equipo - Layout horizontal destacado */}
        <ScrollReveal delay={0.3}>
          <motion.div 
            className="relative"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* FOTO DEL EQUIPO COMPLETO */}
            <div className="relative aspect-[21/9] rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917] via-transparent to-transparent flex items-center justify-center">
                <img
                  src={equipoImg} // Usamos la variable importada arriba
                  alt="Foto del equipo de profesores"
                  className="w-full h-full object-cover"
                  />
              </div>
            </div>

            {/* Overlay decorativo en la esquina */}
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-gradient-to-br from-[#14532D] to-[#1E3A8A] rounded-3xl opacity-20 blur-3xl" />
          </motion.div>
        </ScrollReveal>

        {/* Características del equipo - Grid minimalista */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-2 gap-12">
          <ScrollReveal delay={0.1}>
            <div className="border-l-2 border-[#14532D] pl-6">
              <h3 className="text-2xl font-playfair mb-4">Titulados y certificados</h3>
              <p className="text-white/60 leading-relaxed">
                Todos nuestros entrenadores cuentan con las titulaciones oficiales de la Federación 
                y actualización constante en metodologías de enseñanza.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <div className="border-l-2 border-[#1E3A8A] pl-6">
              <h3 className="text-2xl font-playfair mb-4">Pasión por enseñar</h3>
              <p className="text-white/60 leading-relaxed">
                Más allá de la técnica, transmitimos valores, disciplina y amor por el deporte. 
                Cada alumno es único y merece atención personalizada.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}