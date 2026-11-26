import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/forms/ContactForm";

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 border-b border-line py-24 sm:py-32"
    >
      <Container>
        <div className="grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-24">
          <div>
            <p className="mb-6 text-xs font-bold uppercase tracking-[.18em] text-accent">
              03 / Get in touch
            </p>
            <h2 className="display max-w-xl text-[clamp(3.5rem,7vw,7rem)] font-medium leading-[.84] text-primary">
              Have something in mind?{" "}
              <span className="text-accent">Let&apos;s make it happen.</span>
            </h2>
            <p className="mt-8 max-w-sm text-base leading-7 text-muted">
              Tell us about your idea, your goals, or the experience you want to
              create.
            </p>
            <div className="mt-12 flex items-center gap-4 text-xs font-bold uppercase tracking-[.16em] text-muted">
              <span className="flex size-10 items-center justify-center border border-accent text-accent">
                <ArrowUpRight size={16} />
              </span>
              Good ideas welcome
            </div>
          </div>
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
