import { services } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Reveal } from "@/components/ui/Reveal";
export function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-b border-line py-24 sm:py-32"
    >
      <Container>
        <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
          <Reveal direction="left">
            <SectionHeading
              eyebrow="01 / What we do"
              title="Built for impact. Designed for people."
              description="We combine creative thinking, thoughtful design, and modern technology to build digital experiences that make a difference."
            />
          </Reveal>
          <div className="grid gap-x-8 sm:grid-cols-2">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.08}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
