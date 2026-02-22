import { HeroSection } from "@/components/HeroSection";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="relative">
      <ThemeToggle />
      <HeroSection />
    </main>
  );
}
