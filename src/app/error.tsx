"use client";
import { useEffect } from "react";
import { Container } from "@/components/ui/Container";

export default function Error({
  error,
  reset,
}: Readonly<{ error: Error & { digest?: string }; reset: () => void }>) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <main className="grid min-h-screen place-items-center bg-ink text-primary">
      <Container>
        <div className="max-w-xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[.18em] text-accent">
            Something went wrong
          </p>
          <h1 className="display text-6xl leading-none sm:text-8xl">
            Let&apos;s try that again.
          </h1>
          <p className="mt-6 text-muted">
            This page could not be rendered. You can retry without losing your
            place.
          </p>
          <button
            onClick={() => reset()}
            className="mt-8 border border-accent px-5 py-3 text-sm font-bold text-primary transition-colors hover:bg-accent hover:text-ink"
          >
            Retry
          </button>
        </div>
      </Container>
    </main>
  );
}
