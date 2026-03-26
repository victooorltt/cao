import React from 'react';
import HeroPadel from '../components/padel/HeroPadel';
import StatsSection from '../components/shared/StatsSection';
import PadelFeatures from '../components/padel/PadelFeatures';
import PersonalTraining from '../components/padel/PersonalTraining';
import CTABox from '../components/shared/CTABox';

const padelStats = [
  { value: '+200', label: 'Alumnos' },
  { value: '8+', label: 'Años de edad mínima' },
  { value: '5', label: 'Profesores especializados' }
];

export default function Padel() {
  return (
    <main>
      <HeroPadel />
      
      <StatsSection stats={padelStats} variant="padel" />
      
      <PadelFeatures />
      
      <PersonalTraining />
      
      <section className="py-16 bg-[#FAFAF9]">
        <div className="max-w-4xl mx-auto px-6">
          <CTABox
            title="¿Listo para empezar a jugar?"
            description="Únete a la Escuela de Pádel del Centro Asturiano de Oviedo. Infórmate sobre grupos y horarios."
            buttonText="Inscribirse"
            href="mailto:escuelapadelcao@gmail.com?subject=Inscripción - Escuela de Pádel"
            variant="padel"
          />
        </div>
      </section>
    </main>
  );
}