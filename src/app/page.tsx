import Hero from '@/components/hero/Hero';
import StoryContainer from '@/components/storytelling/StoryContainer';
import CoffeeCollection from '@/components/collection/CoffeeCollection';
import BrewLab from '@/components/preparation/BrewLab';
import Craftsmanship from '@/components/craftsmanship/Craftsmanship';

export default function HomePage() {
  return (
    <>
      <Hero />
      <StoryContainer />
      <CoffeeCollection />
      <BrewLab />
      <Craftsmanship />
    </>
  );
}
