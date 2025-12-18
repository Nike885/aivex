import Navigation from '@/components/sections/navigation';
import HeroHeader from '@/components/sections/hero-header';
import IntroStatement from '@/components/sections/intro-statement';
import SelectedWorks from '@/components/sections/selected-works';
import ServicesGrid from '@/components/sections/services-grid';
import ClientReviews from '@/components/sections/client-reviews';
import Footer from '@/components/sections/footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Navigation />
      <main>
        <HeroHeader />
        <IntroStatement />
        <SelectedWorks />
        <ServicesGrid />
        <ClientReviews />
      </main>
      <Footer />
    </div>
  );
}