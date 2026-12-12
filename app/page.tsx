import HeroBackground from "@/components/home/HeroBackground";
import ComingSoonCard from "@/components/home/ComingSoonCard";

export default function Home() {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden p-6">
      <HeroBackground />
      <ComingSoonCard />
    </main>
  );
}
