import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Stats } from "@/components/Stats";
import { Journey } from "@/components/Journey";
import { Approach } from "@/components/Approach";
import { Lab } from "@/components/Lab";
import { Education } from "@/components/Education";
import { Beyond } from "@/components/Beyond";
import { Contacto } from "@/components/Contacto";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <main className="relative">
      <ScrollProgress />
      <Nav />
      <Hero />
      <Marquee />
      <Stats />
      <Journey />
      <Approach />
      <Lab />
      <Education />
      <Beyond />
      <Contacto />
    </main>
  );
}
