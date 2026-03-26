import React from 'react';
import ScrollReveal from './ScrollReveal';

export default function CTABox({ 
  title, 
  description, 
  buttonText, 
  href, 
  variant = 'tennis' 
}) {
  const styles = {
    tennis: {
      border: 'border-[#14532D]/30',
      bg: 'bg-[#14532D]/5',
      button: 'bg-[#14532D] hover:bg-[#14532D]/90'
    },
    padel: {
      border: 'border-[#1E3A8A]/30',
      bg: 'bg-[#1E3A8A]/5',
      button: 'bg-[#1E3A8A] hover:bg-[#1E3A8A]/90'
    }
  };

  const style = styles[variant];

  return (
    <ScrollReveal>
      <div className={`rounded-3xl border-2 ${style.border} ${style.bg} p-8 md:p-12 text-center`}>
        <h3 className="font-playfair text-2xl md:text-3xl text-[#1C1917] mb-4">
          {title}
        </h3>
        <p className="text-[#1C1917]/70 mb-8 max-w-lg mx-auto">
          {description}
        </p>
        <a 
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-block ${style.button} text-white px-8 py-4 rounded-full font-medium transition-all duration-300 hover:scale-105`}
        >
          {buttonText}
        </a>
      </div>
    </ScrollReveal>
  );
}