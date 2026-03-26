import React from 'react';
import ScrollReveal from '../shared/ScrollReveal';

const features = [
  {
    title: "Formación desde los 4 años",
    description: "Iniciamos a los más pequeños en el mundo del tenis con una metodología adaptada y divertida, desarrollando sus habilidades motrices y amor por el deporte.",
    image: "https://images.unsplash.com/photo-1596467167331-3c3cc27bef17?w=800&q=80"
  },
  {
    title: "Adultos de todos los niveles",
    description: "Desde principiantes hasta jugadores avanzados, ofrecemos grupos adaptados a cada nivel para garantizar una progresión óptima.",
    image: "https://images.unsplash.com/photo-1599586120429-48281b6f0ece?w=800&q=80"
  },
  {
    title: "Horarios Flexibles",
    description: "Horarios amplios de lunes a domingo que permiten a padres e hijos disfrutar del tenis. Mientras los niños entrenan, los padres también pueden jugar.",
    image: "https://images.unsplash.com/photo-1551773188-0801da12ddda?w=800&q=80"
  }
];

export default function TenisInfo() {
  return (
    <section className="py-20 md:py-28 bg-[#FAFAF9]">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-20">
            <span className="text-[#14532D] text-sm tracking-[0.25em] uppercase">
              Nuestra Metodología
            </span>
            <h2 className="font-playfair text-3xl md:text-4xl text-[#1C1917] mt-4 max-w-2xl mx-auto">
              Una escuela de tenis para toda la familia
            </h2>
          </div>
        </ScrollReveal>

        <div className="space-y-20 md:space-y-32">
          {features.map((feature, index) => (
            <ScrollReveal key={index} delay={0.1}>
              <div className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-16 items-center`}>
                {/* Image */}
                <div className="w-full md:w-1/2">
                  <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>
                </div>

                {/* Content */}
                <div className="w-full md:w-1/2">
                  <span className="text-[#14532D] text-sm tracking-wider">
                    0{index + 1}
                  </span>
                  <h3 className="font-playfair text-2xl md:text-3xl text-[#1C1917] mt-2 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-[#1C1917]/70 text-lg leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}