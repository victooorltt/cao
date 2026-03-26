import React from 'react';
import HeroTenis from '../components/tenis/HeroTenis';
import StatsSection from '../components/shared/StatsSection';
import TenisInfo from '../components/tenis/TenisInfo';
import CTABox from '../components/shared/CTABox';
import DirectorCard from '../components/tenis/DirectorCard';

const tenisStats = [
  { value: '+600', label: 'Alumnos' },
  { value: '4+', label: 'Años de edad mínima' },
  { value: '7', label: 'Días a la semana' }
];

export default function Tenis() {
  return (
    <main>
      <HeroTenis />
      
      <StatsSection stats={tenisStats} variant="tennis" />
      
      <TenisInfo />
      
      <section className="py-16 bg-[#FAFAF9]">
        <div className="max-w-4xl mx-auto px-6">
          <CTABox
            title="¿Quieres unirte a nuestra escuela?"
            description="Solicita tu plaza en la Escuela de Tenis del Centro Asturiano de Oviedo. Plazas limitadas."
            buttonText="Solicitar Plaza"
            href="mailto:escuelateniscao@gmail.com?subject=Solicitud de plaza - Escuela de Tenis"
            variant="tennis"
          />
        </div>
      </section>
      
      <DirectorCard />
    </main>
  );
}