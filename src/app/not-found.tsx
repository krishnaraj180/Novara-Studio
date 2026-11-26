import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-ink text-primary">
      <Container>
        <div className="max-w-xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[.18em] text-accent">
            404 / Not found
          </p>
          <h1 className="display text-6xl leading-none sm:text-8xl">
            This page took a wrong turn.
          </h1>
          <p className="mt-6 text-muted">
            The page you are looking for does not exist.
          </p>
          <Link
            href="/#home"
            className="mt-8 inline-flex border border-accent px-5 py-3 text-sm font-bold text-primary transition-colors hover:bg-accent hover:text-ink"
          >
            Return home
          </Link>
        </div>
      </Container>
    </main>
  );
}
