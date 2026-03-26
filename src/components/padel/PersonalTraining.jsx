import React from 'react';
import ScrollReveal from '../shared/ScrollReveal';

export default function PersonalTraining() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <ScrollReveal className="w-full lg:w-1/2">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden aspect-square">
                <img
                  src=""
                  alt="Entrenamiento personalizado"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#1E3A8A]/10 rounded-3xl -z-10" />
            </div>
          </ScrollReveal>

          <ScrollReveal className="w-full lg:w-1/2" delay={0.2}>
            <span className="text-[#1E3A8A] text-sm tracking-[0.25em] uppercase">
              Atención Exclusiva
            </span>
            <h2 className="font-playfair text-3xl md:text-4xl text-[#1C1917] mt-4 mb-6">
              Entrenador Personalizado
            </h2>
            <p className="text-[#1C1917]/70 text-lg leading-relaxed mb-6">
              Lleva tu juego al siguiente nivel con sesiones de entrenamiento personalizado. 
              Nuestros entrenadores analizan tu técnica, identifican áreas de mejora y diseñan 
              un plan de entrenamiento adaptado a tus objetivos.
            </p>
            <ul className="space-y-4">
              {[
                'Análisis técnico personalizado',
                'Plan de entrenamiento a medida',
                'Seguimiento de progresión',
                'Flexibilidad horaria total'
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3 text-[#1C1917]/80">
                  <div className="w-2 h-2 rounded-full bg-[#1E3A8A]" />
                  {item}
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}