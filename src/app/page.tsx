import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Poles from '@/components/sections/Poles';
import LaVision from '@/components/sections/LaVision';
import Services from '@/components/sections/Services';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <About />
      <Poles />
      <LaVision />
      <Services />
      <Footer />
    </main>
  );
}