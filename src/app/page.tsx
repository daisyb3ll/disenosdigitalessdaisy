import { Container } from "@/components/primitives/Container";
import { PaperHeader } from "@/components/ui/PaperHeader";
import { Hero } from "@/components/sections/Hero";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { ProjectDirectory } from "@/components/sections/ProjectDirectory";

export default function Home() {
  return (
    <main>
      <Container className="pt-rhythm">
        <PaperHeader title="portfolio homepage" />
      </Container>
      <Hero />
      <FeaturedWork />
      <ProjectDirectory />
    </main>
  );
}