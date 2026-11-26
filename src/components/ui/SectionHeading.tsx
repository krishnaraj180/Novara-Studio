import { cn } from "@/lib/utils";
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: Readonly<{
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}>) {
  return (
    <div
      className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}
    >
      <p className="mb-5 font-body text-xs font-bold uppercase tracking-[.18em] text-accent">
        {eyebrow}
      </p>
      <h2 className="display text-4xl font-medium leading-[.95] text-primary sm:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="mt-6 max-w-xl text-base leading-7 text-muted">
          {description}
        </p>
      )}
    </div>
  );
}
