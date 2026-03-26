import React from 'react';
import ScrollReveal from './ScrollReveal';

export default function StatsSection({ stats, variant = 'tennis' }) {
  const accentColor = variant === 'tennis' ? '#14532D' : '#1E3A8A';

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <ScrollReveal key={index} delay={index * 0.15}>
              <div className="text-center">
                <div 
                  className="font-playfair text-6xl md:text-7xl lg:text-8xl font-bold mb-4"
                  style={{ color: accentColor }}
                >
                  {stat.value}
                </div>
                <div className="text-[#1C1917]/60 text-lg tracking-wide uppercase">
                  {stat.label}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}