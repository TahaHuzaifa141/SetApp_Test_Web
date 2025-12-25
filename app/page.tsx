import Hero from "@/components/Hero";
import Features from "@/components/Features";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#1c1c1e]">
      <Hero />
      <Features />
      {/* Other sections will go here */}
    </main>
  );
}
