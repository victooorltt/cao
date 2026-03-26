import React from 'react';
import { Phone, Mail } from 'lucide-react';
import ScrollReveal from '../shared/ScrollReveal';

export default function DirectorCard() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <ScrollReveal>
          <div className="bg-[#FAFAF9] rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-[#14532D]/10 flex items-center justify-center flex-shrink-0">
              <span className="font-playfair text-3xl md:text-4xl text-[#14532D]">PP</span>
            </div>
            
            <div className="text-center md:text-left">
              <span className="text-[#14532D] text-sm tracking-wider uppercase">
                Director de la Escuela
              </span>
              <h3 className="font-playfair text-2xl md:text-3xl text-[#1C1917] mt-2 mb-4">
                Pelayo Pérez
              </h3>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <a 
                  href="tel:627974236"
                  className="inline-flex items-center gap-2 text-[#1C1917]/70 hover:text-[#14532D] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  627 974 236
                </a>
                <a 
                  href="mailto:escuelateniscao@gmail.com"
                  className="inline-flex items-center gap-2 text-[#1C1917]/70 hover:text-[#14532D] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  escuelateniscao@gmail.com
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}