import { MoveUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MotionArtwork } from "@/components/ui/MotionArtwork";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-line"
    >
      <div className="grid-lines absolute inset-0 opacity-70" />
      <Container className="relative">
        <div className="grid min-h-[calc(100vh-72px)] items-center gap-14 py-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-10 lg:py-24">
          <div className="max-w-3xl">
            <p className="mb-8 flex items-center gap-3 text-xs font-bold uppercase tracking-[.18em] text-accent">
              <span className="size-2 rounded-full bg-accent" />
              Independent digital design studio
            </p>
            <h1 className="display max-w-4xl text-[clamp(4rem,10vw,9.5rem)] font-medium leading-[.82] text-primary">
              Design beyond <span className="text-accent">the ordinary.</span>
            </h1>
            <p className="mt-10 max-w-md text-base leading-7 text-muted sm:text-lg">
              We transform bold ideas into meaningful digital experiences
              through strategy, design, and technology.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button
                href="#portfolio"
                size="lg"
                icon={<MoveUpRight size={16} />}
              >
                Explore our work
              </Button>
              <Button href="#contact" variant="outline" size="lg">
                Let&apos;s talk
              </Button>
            </div>
          </div>
          <MotionArtwork />
        </div>
      </Container>
    </section>
  );
}
