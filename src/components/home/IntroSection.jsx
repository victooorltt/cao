import React from 'react';
import ScrollReveal from '../shared/ScrollReveal';

export default function IntroSection() {
  return (
    <section className="py-24 md:py-32 bg-[#FAFAF9]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <ScrollReveal>
          <span className="inline-block text-[#14532D] text-sm tracking-[0.25em] uppercase mb-8">
            Nuestra Esencia
          </span>
        </ScrollReveal>
        
        <ScrollReveal delay={0.1}>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl text-[#1C1917] leading-relaxed mb-8">
            Boladeset es una empresa especializada en la gestión global de Escuelas de Tenis y Pádel
          </h2>
        </ScrollReveal>
        
        <ScrollReveal delay={0.2}>
          <p className="text-[#1C1917]/70 text-lg md:text-xl leading-relaxed mb-12">
            Con más de 30 años de experiencia, nuestro cuerpo técnico compuesto por 
            <span className="text-[#14532D] font-medium"> 8 profesores titulados </span>
            reúne juventud y experiencia para ofrecer una formación deportiva de excelencia.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="flex flex-wrap justify-center gap-12 md:gap-20">
            <div className="text-center">
              <div className="font-playfair text-5xl md:text-6xl text-[#14532D] font-bold">8</div>
              <div className="text-[#1C1917]/60 text-sm uppercase tracking-wider mt-2">Profesores Titulados</div>
            </div>
            <div className="text-center">
              <div className="font-playfair text-5xl md:text-6xl text-[#14532D] font-bold">+30</div>
              <div className="text-[#1C1917]/60 text-sm uppercase tracking-wider mt-2">Años de Experiencia</div>
            </div>
            <div className="text-center">
              <div className="font-playfair text-5xl md:text-6xl text-[#14532D] font-bold">+800</div>
              <div className="text-[#1C1917]/60 text-sm uppercase tracking-wider mt-2">Alumnos Activos</div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}