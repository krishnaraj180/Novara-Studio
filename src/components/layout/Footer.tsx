import { Container } from "@/components/ui/Container";
import { navigation } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <span className="display text-lg font-bold tracking-[-.08em] text-primary">
              NOVARA
              <span className="text-accent">®</span>
            </span>
            <p className="mt-3 max-w-xs text-sm leading-6 text-muted">
              Independent digital design studio.
            </p>
          </div>
          <div>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[.16em] text-accent">
              Navigate
            </p>
            <nav
              className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-muted"
              aria-label="Footer navigation"
            >
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="transition-colors hover:text-primary"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
          <div className="flex flex-col justify-between gap-5 md:items-end">
            <p className="max-w-xs text-sm leading-6 text-muted md:text-right">
              Designed with intention.
              <br />
              Built for impact.
            </p>
            <a
              href="#home"
              className="text-sm text-primary transition-colors hover:text-accent"
            >
              Back to top ↑
            </a>
          </div>
        </div>
        <div className="mt-12 border-t border-line pt-5 text-xs text-muted">
          © {new Date().getFullYear()}
          Novara Studio
        </div>
      </Container>
    </footer>
  );
}
