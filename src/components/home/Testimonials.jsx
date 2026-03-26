import React from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from '../shared/ScrollReveal';

import padelImg from '../../img/pistasPadelPanoramica.jpg';
import tenisImg from '../../img/pistasTenisCAO.jpg';

export default function Instalaciones() {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <ScrollReveal>
          <div className="mb-32 text-center">
            <h2 className="font-playfair text-6xl md:text-7xl text-[#1C1917] mb-6">
              Nuestras Instalaciones
            </h2>
            <p className="text-2xl text-[#1C1917]/60 max-w-3xl mx-auto">
              Espacios diseñados para que puedas disfrutar del deporte en las mejores condiciones
            </p>
          </div>
        </ScrollReveal>

        {/* TENIS */}
        <div className="mb-40">
          <ScrollReveal delay={0.1}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start mb-20">
              <div className="lg:col-span-5">
                <span className="text-[#14532D] text-sm tracking-widest uppercase mb-8 block">
                  Tenis
                </span>
                <h3 className="font-playfair text-5xl text-[#1C1917] mb-8 leading-tight">
                  6 pistas de Greenset
                </h3>
                <div className="space-y-6 text-lg text-[#1C1917]/70 leading-relaxed">
                  <p>
                    Nuestras pistas cuentan con superficie Greenset, la misma utilizada en torneos profesionales. 
                    Una superficie rápida y cómoda que reduce el impacto en las articulaciones.
                  </p>
                  <p>
                    Iluminación LED en todas las pistas para que puedas jugar en cualquier momento del día. 
                    Desde las primeras horas de la mañana hasta última hora de la noche.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                {/* FOTO PRINCIPAL TENIS - Vista general de las pistas */}
                <motion.div 
                  className="relative aspect-[16/10] rounded-3xl overflow-hidden"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                >
                  <img
                     src={tenisImg} // Usamos la variable importada arriba
                      alt="Vista general de las pistas de Tenis"
                      className="w-full h-full object-cover"
                 />
                </motion.div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* PADEL */}
        <div>
          <ScrollReveal delay={0.1}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start mb-20">
              <div className="lg:col-span-7 lg:order-2">
                <span className="text-[#1E3A8A] text-sm tracking-widest uppercase mb-8 block">
                  Pádel
                </span>
                <h3 className="font-playfair text-5xl text-[#1C1917] mb-8 leading-tight">
                  6 pistas cubiertas
                </h3>
                <div className="space-y-6 text-lg text-[#1C1917]/70 leading-relaxed">
                  <p>
                    Todas nuestras pistas de pádel están cubiertas, lo que permite jugar durante todo el año 
                    sin importar el clima. Llueva, nieve o haga sol, siempre puedes contar con nosotros.
                  </p>
                  <p>
                    Climatización y ventilación en todas las pistas. Césped artificial de última generación 
                    que ofrece el mejor bote y tracción para un juego seguro y cómodo.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 lg:order-1">
                {/* FOTO PRINCIPAL PADEL - Vista general de las pistas */}
                <motion.div 
                  className="relative aspect-[16/10] rounded-3xl overflow-hidden"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                >
                  <img
                     src={padelImg} // Usamos la variable importada arriba
                      alt="Vista general de las pistas de Pádel"
                      className="w-full h-full object-cover"
                 />
                </motion.div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}