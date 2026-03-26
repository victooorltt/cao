import React from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import ScrollReveal from '../shared/ScrollReveal';

export default function ContactInfo() {
  return (
    <ScrollReveal>
      <div className="space-y-8">
        <div>
          <span className="text-[#14532D] text-sm tracking-[0.25em] uppercase">
            Contacto
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl text-[#1C1917] mt-4 mb-6">
            Hablemos
          </h2>
          <p className="text-[#1C1917]/70 text-lg leading-relaxed">
            ¿Tienes dudas sobre nuestras escuelas? Estamos aquí para ayudarte. 
            Contáctanos por el medio que prefieras.
          </p>
        </div>

        {/* Director */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_4px_40px_rgba(0,0,0,0.06)]">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-full bg-[#14532D]/10 flex items-center justify-center">
              <span className="font-playfair text-lg text-[#14532D]">PP</span>
            </div>
            <div>
              <h3 className="font-medium text-[#1C1917]">Pelayo Pérez</h3>
              <p className="text-[#1C1917]/60 text-sm">Director</p>
            </div>
          </div>
          
          <a 
            href="https://wa.me/34627974236"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-[#1C1917]/70 hover:text-[#14532D] transition-colors mb-3"
          >
            <MessageCircle className="w-5 h-5" />
            <span>627 974 236 (WhatsApp)</span>
          </a>
          
          <a 
            href="tel:627974236"
            className="flex items-center gap-3 text-[#1C1917]/70 hover:text-[#14532D] transition-colors"
          >
            <Phone className="w-5 h-5" />
            <span>627 974 236</span>
          </a>
        </div>

        {/* Emails by Sport */}
        <div className="space-y-4">
          <div className="bg-[#14532D]/5 border border-[#14532D]/20 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-[#14532D]" />
              <span className="font-medium text-[#1C1917]">Escuela de Tenis</span>
            </div>
            <a 
              href="mailto:escuelateniscao@gmail.com"
              className="flex items-center gap-3 text-[#1C1917]/70 hover:text-[#14532D] transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>escuelateniscao@gmail.com</span>
            </a>
          </div>
          
          <div className="bg-[#1E3A8A]/5 border border-[#1E3A8A]/20 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-[#1E3A8A]" />
              <span className="font-medium text-[#1C1917]">Escuela de Pádel</span>
            </div>
            <a 
              href="mailto:escuelapadelcao@gmail.com"
              className="flex items-center gap-3 text-[#1C1917]/70 hover:text-[#1E3A8A] transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>escuelapadelcao@gmail.com</span>
            </a>
          </div>
        </div>

        {/* Location */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_4px_40px_rgba(0,0,0,0.06)]">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#14532D]/10 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5 text-[#14532D]" />
            </div>
            <div>
              <h3 className="font-medium text-[#1C1917] mb-1">Ubicación</h3>
              <p className="text-[#1C1917]/70">
                Centro Asturiano de Oviedo<br />
                Oviedo, Asturias
              </p>
            </div>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}