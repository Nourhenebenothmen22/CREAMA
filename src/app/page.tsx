import CinematicIntro from '@/components/intro/CinematicIntro';
import Hero from '@/components/hero/Hero';
import FloatingBeansScene from '@/components/storytelling/FloatingBeansScene';
import CoffeeCollection from '@/components/collection/CoffeeCollection';
import BrewLab from '@/components/preparation/BrewLab';
import Craftsmanship from '@/components/craftsmanship/Craftsmanship';

export default function HomePage() {
  return (
    <>
      <CinematicIntro />
      <Hero />
      <FloatingBeansScene />
      <CoffeeCollection />
      <BrewLab />
      <Craftsmanship />
    </>
  );
}
