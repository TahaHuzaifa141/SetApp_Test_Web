import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Journey from "@/components/Journey";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#1c1c1e]">
      <Hero />
      <Features />
      <Journey />
      <Reviews />
      <Footer />
    </main>
  );
}
