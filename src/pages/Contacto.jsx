import React from 'react';
import { motion } from 'framer-motion';
import ContactInfo from '../components/contacto/ContactInfo';
import ContactForm from '../components/contacto/ContactForm';

export default function Contacto() {
  return (
    <main>
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[400px] w-full overflow-hidden flex flex-col items-center justify-center">
        {/* IMAGEN DE FONDO (Sin cambios) */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1529926706528-db9e5010cd3e?w=1920&q=80"
            alt="Instalaciones deportivas"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/70" />
        </div>  
        {/* CONTENIDO */}
        {/* AÑADIDO: pt-20 para compensar si tienes un navbar fijo encima */}
        <div className="relative z-10 h-full w-full flex flex-col items-center justify-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center px-6 max-w-4xl mx-auto" // Limpiadas clases innecesarias y añadido max-w
          >
          <h1 className="font-playfair text-4xl md:text-5xl text-white mb-4">
            Contacto
          </h1>
          <p className="text-white/80 text-lg">
            Estamos aquí para resolver todas tus dudas
          </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-28 bg-[#FAFAF9]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <ContactInfo />
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}