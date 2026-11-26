import { Code2, PenTool, Shapes, TrendingUp } from "lucide-react";
import type { Service } from "@/types";
const icons = {
  "pen-tool": PenTool,
  code: Code2,
  shapes: Shapes,
  "trending-up": TrendingUp,
};
export function ServiceCard({ service }: Readonly<{ service: Service }>) {
  const Icon = icons[service.icon];
  return (
    <article className="group relative border-t border-line py-7 transition-colors duration-300 hover:border-accent sm:py-9">
      <div className="mb-10 flex items-center justify-between">
        <span className="flex size-11 items-center justify-center border border-line bg-surface text-accent transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
          <Icon size={20} strokeWidth={1.5} />
        </span>
        <span className="font-body text-xs font-bold text-muted">
          {service.number}
        </span>
      </div>
      <h3 className="display text-2xl text-primary transition-colors group-hover:text-accent">
        {service.title}
      </h3>
      <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
        {service.description}
      </p>
      <ul className="mt-6 space-y-2 border-t border-line pt-5 text-xs font-bold uppercase tracking-[.12em] text-muted">
        {service.capabilities.map((capability) => (
          <li key={capability}>{capability}</li>
        ))}
      </ul>
    </article>
  );
}
