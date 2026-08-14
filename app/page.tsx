import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LandingExtras from "@/components/LandingExtras";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="noise flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <LandingExtras />
      </main>
      <Footer />
    </div>
  );
}
