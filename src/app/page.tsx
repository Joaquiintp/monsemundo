import Hero from '@/components/Hero';
import WorldMap from '@/components/WorldMap';
import AlumniGallery from '@/components/AlumniGallery';
import ParticipationCards from '@/components/ParticipationCards';
import ParticipateNow from '@/components/ParticipateNow';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <WorldMap />
      <AlumniGallery />
      <ParticipationCards />
      <ParticipateNow />
    </main>
  );
}
