import { projects } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";

export function Portfolio() {
  return (
    <section
      id="portfolio"
      className="scroll-mt-20 border-b border-line py-24 sm:py-32"
    >
      <Container>
        <Reveal direction="left">
          <SectionHeading
            eyebrow="02 / Selected work"
            title="Ideas brought to life."
            description="A collection of concept projects exploring the intersection of design, technology, and human experience."
          />
        </Reveal>
        <div className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
