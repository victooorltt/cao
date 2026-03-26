import React from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from '../shared/ScrollReveal';

const features = [
  {
    title: "Escuela Infantil Y Adultos",
    description: "Niños desde 8 años y adultos de todos los niveles. Más de 200 alumnos activos que disfrutan del pádel cada día.",
    image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&q=80",
  },
  {
    title: "Competición Federada",
    description: "Equipos federados que compiten a nivel regional y nacional. Formamos campeones con mentalidad ganadora.",
    image: "",
  },
  {
    title: "Liga Social Y Torneos",
    description: "Liga social de pádel y torneos regulares para todos los niveles. Diversión y competición en equilibrio perfecto.",
    image: "",
  },
  {
    title: "Entrenamiento Personalizado",
    description: "Entrenador personalizado para acelerar tu progresión. Sesiones individuales o en pequeños grupos adaptadas a ti.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
  }
];

export default function PadelFeatures() {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      {/* Large decorative circle */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#1E3A8A]/5 rounded-full translate-x-1/2 -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <ScrollReveal>
          <div className="mb-32">
            
            <h2 className="font-playfair text-6xl md:text-7xl text-[#1C1917] mt-4 max-w-3xl">
              Todo lo que necesitas para crecer
            </h2>
          </div>
        </ScrollReveal>

        {/* Features List */}
        <div className="space-y-32">
          {features.map((feature, index) => (
            <ScrollReveal key={index} delay={0.1}>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center`}
              >
                {/* Image Side */}
                <motion.div 
                  className="w-full lg:w-1/2 relative"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                >
                  

                  {/* Image Container */}
                  <div className="relative rounded-[3rem] overflow-hidden aspect-[4/3] shadow-2xl group">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A8A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </motion.div>

                {/* Content Side */}
                <div className="w-full lg:w-1/2">
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    {/* Title */}
                    <h3 className="font-playfair text-4xl md:text-5xl text-[#1C1917] mb-6 leading-tight">
                      {feature.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xl text-[#1C1917]/70 leading-relaxed mb-8">
                      {feature.description}
                    </p>

                    {/* Decorative Line */}
                    <div className="flex items-center gap-4">
                      <div className="h-px flex-1 bg-gradient-to-r from-[#1E3A8A] to-transparent" />
                      <span className="text-[#1E3A8A]/40 text-sm font-semibold tracking-widest">
                      </span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom decorative element */}
        <div className="mt-32 flex justify-center">
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-[#1E3A8A] to-transparent rounded-full" />
        </div>
      </div>
    </section>
  );
}