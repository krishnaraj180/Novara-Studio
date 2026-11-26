"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/types";
export function ProjectCard({ project }: Readonly<{ project: Project }>) {
  const reduced = useReducedMotion();
  return (
    <article className="group">
      <motion.div
        className="relative aspect-[1.32] overflow-hidden"
        whileHover={reduced ? undefined : { scale: 1.015 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src={project.imagePath}
          alt={project.imageAlt}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </motion.div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[.16em] text-accent">
            {project.number} / Concept project
          </p>
          <h3 className="display text-2xl text-primary transition-colors group-hover:text-accent">
            {project.title}
          </h3>
          <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
            {project.description}
          </p>
        </div>
        <span className="max-w-[10rem] shrink-0 pt-1 text-right text-[10px] font-bold uppercase leading-5 tracking-[.14em] text-muted">
          {project.category}
        </span>
      </div>
    </article>
  );
}
