import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Journey from "@/components/Journey";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#1c1c1e]">
      <Hero />
      <hr className="border-gray-800/50 max-w-7xl mx-auto" />
      <Features />
      <hr className="border-gray-800/50 max-w-7xl mx-auto" />
      <Journey />
      <hr className="border-gray-800/50 max-w-7xl mx-auto" />
      <Reviews />
      <Footer />
    </main>
  );
}
