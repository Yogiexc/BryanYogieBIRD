import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import SequenceScroll from "@/components/SequenceScroll";
import About from "@/components/About";
import Birds from "@/components/Birds";
import Stats from "@/components/Stats";
import Location from "@/components/Location";
import Community from "@/components/Community";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="relative min-h-screen">
        <Preloader />
        <Navbar />
        
        {/* Cinematic Scrollytelling Hero */}
        <SequenceScroll />

        {/* Content Sections */}
        <div className="relative z-10 bg-forest shadow-[0_-50px_100px_rgba(0,0,0,0.5)]">
          <About />
          <Birds />
          <Stats />
          <Location />
          <Community />
          <Gallery />
          <Footer />
        </div>
      </main>
    </SmoothScroll>
  );
}
