import React from 'react';
import HeroHome from '../components/home/HeroHome';
import IntroSection from '../components/home/IntroSection';
import BentoGrid from '../components/home/BentoGrid';
import Testimonials from '../components/home/Testimonials';
import Partners from '../components/home/Partners';

export default function Home() {
  return (
    <main>
      <HeroHome />
      <IntroSection />
      <BentoGrid />
      <Testimonials />
      <Partners />
    </main>
  );
}