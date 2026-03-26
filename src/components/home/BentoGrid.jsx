import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import ScrollReveal from '../shared/ScrollReveal';

export default function BentoGrid() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-[#14532D] text-sm tracking-[0.25em] uppercase">
              Nuestras Escuelas
            </span>
            <h2 className="font-playfair text-3xl md:text-4xl text-[#1C1917] mt-4">
              Formación Integral
            </h2>
          </div>
        </ScrollReveal>

        {/* Primera fila: Tennis y Padel del mismo tamaño */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Tennis Card */}
          <ScrollReveal delay={0.1}>
            <Link to={createPageUrl('Tenis')} className="block group h-full">
              <div className="relative h-full min-h-[400px] rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=1200&q=80"
                  alt="Escuela de Tenis"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
                  <span className="inline-block bg-[#14532D] text-white text-xs tracking-wider uppercase px-4 py-2 rounded-full mb-4">
                    Tenis
                  </span>
                  <h3 className="font-playfair text-2xl md:text-3xl text-white mb-2">
                    +600 Alumnos
                  </h3>
                  <p className="text-white/80 text-sm md:text-base">
                    Desde los 4 años hasta adultos de todos los niveles
                  </p>
                </div>
              </div>
            </Link>
          </ScrollReveal>

          {/* Padel Card */}
          <ScrollReveal delay={0.2}>
            <Link to={createPageUrl('Padel')} className="block group h-full">
              <div className="relative h-full min-h-[400px] rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1612534847738-b3af9bc31f0c?w=800&q=80"
                  alt="Escuela de Pádel"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
                  <span className="inline-block bg-[#1E3A8A] text-white text-xs tracking-wider uppercase px-4 py-2 rounded-full mb-4">
                    Pádel
                  </span>
                  <h3 className="font-playfair text-2xl md:text-3xl text-white mb-2">
                    +200 Alumnos
                  </h3>
                </div>
              </div>
            </Link>
          </ScrollReveal>
        </div>

        {/* Segunda fila: Tres cards del mismo tamaño */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Green Card */}
          <ScrollReveal delay={0.3}>
            <div className="bg-[#14532D] rounded-3xl p-8 h-full min-h-[200px] flex flex-col justify-between">
              <div>
                <span className="text-white/60 text-sm tracking-wider uppercase">
                  Horarios
                </span>
                <h3 className="font-playfair text-2xl text-white mt-2">
                  Lunes a Domingo
                </h3>
              </div>
              <p className="text-white/80 text-sm">
                Flexibilidad total para conciliar la actividad deportiva con tu día a día
              </p>
            </div>
          </ScrollReveal>

          {/* Experience Card */}
          <ScrollReveal delay={0.4}>
            <div className="relative rounded-3xl overflow-hidden h-full min-h-[200px]">
              <img
                src="https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=800&q=80"
                alt="Profesores experimentados"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50" />
              <div className="relative z-10 p-6 h-full flex flex-col justify-end">
                <span className="text-white/60 text-xs tracking-wider uppercase mb-2">
                  Equipo Técnico
                </span>
                <h3 className="font-playfair text-xl text-white">
                  Juventud y Experiencia
                </h3>
              </div>
            </div>
          </ScrollReveal>

          {/* Competition Card */}
          <ScrollReveal delay={0.5}>
            <div className="bg-[#1E3A8A] rounded-3xl p-8 h-full min-h-[200px] flex flex-col justify-between">
              <div>
                <span className="text-white/60 text-sm tracking-wider uppercase">
                  Competición
                </span>
                <h3 className="font-playfair text-2xl text-white mt-2">
                  Equipos Federados
                </h3>
              </div>
              <p className="text-white/80 text-sm">
                Liga social y torneos para todos los niveles
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}