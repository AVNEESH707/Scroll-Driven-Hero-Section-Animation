import HeroSection from "../components/HeroSection";

export default function Home() {
  return (
    <main>
      <HeroSection />

      <section className="h-[200vh] flex items-center justify-center bg-gray-100">
        <h2 className="text-6xl font-bold">More Content</h2>
      </section>

    </main>
  );
}