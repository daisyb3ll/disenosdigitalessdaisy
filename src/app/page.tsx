import { Container } from "@/components/primitives/Container";
import { PaperHeader } from "@/components/ui/PaperHeader";
import { Hero } from "@/components/sections/Hero";
import { FeaturedWork } from "@/components/sections/FeaturedWork";

export default function Home() {
  return (
    <main>
      <Container className="pt-pad">
        <PaperHeader title="portfolio homepage" />
      </Container>
      <Hero />
      <FeaturedWork />
    </main>
  );
}