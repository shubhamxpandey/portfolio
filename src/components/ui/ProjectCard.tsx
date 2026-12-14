"use client";

import React, { useState } from "react";

import { Project } from "@/data/portfolio";
import { motion } from "framer-motion";
import {
  TbBrandGithub,
  TbExternalLink,
  TbLayoutGrid,
  TbServer,
} from "react-icons/tb";
import Link from "next/link";
import Image from "next/image";

export const ProjectCard = React.memo(function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="w-full group relative bg-slate-900/55 backdrop-blur-md rounded-2xl overflow-hidden border border-slate-800/90 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1.5 flex flex-col"
    >
      {/* Subtle Spotlight Glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300 z-0"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(420px circle at ${mousePos.x}px ${mousePos.y}px, rgba(45, 212, 191, 0.12), transparent 60%)`,
        }}
      />

      {/* Image Container */}
      <div className="relative h-52 w-full overflow-hidden flex-shrink-0 bg-slate-900 z-10">
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
        {project.subtitle && (
          <span className="absolute top-3 left-3 text-xs font-semibold text-primary bg-slate-950/85 backdrop-blur-sm border border-primary/30 px-3 py-1 rounded-full">
            {project.subtitle}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1 relative z-10">
        <h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-300 text-sm mb-4 leading-relaxed">
          {project.description}
        </p>

        {project.highlights.length > 0 && (
          <ul className="list-disc list-outside ml-4 space-y-1.5 text-slate-400 text-xs leading-relaxed mb-5">
            {project.highlights.slice(0, 2).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-1.5 mb-4 mt-auto">
          {project.techStack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="text-xs font-medium text-slate-300 bg-slate-800/90 border border-slate-700/50 px-2.5 py-1 rounded-md"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 6 && (
            <span className="text-xs font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-md">
              +{project.techStack.length - 6}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-800/80">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-secondary transition-colors cursor-pointer"
          >
            <TbLayoutGrid size={15} />
            Architecture Details
          </button>

          <div className="flex items-center gap-3">
            {project.github && (
              <Link
                href={project.github}
                target="_blank"
                className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
              >
                <TbBrandGithub size={15} /> Code
              </Link>
            )}
            {project.link && (
              <Link
                href={project.link}
                target="_blank"
                className="flex items-center gap-1.5 text-xs text-primary hover:text-primary/80 transition-colors"
              >
                <TbExternalLink size={15} /> Live
              </Link>
            )}
            {!project.github && !project.link && (
              <span className="flex items-center gap-1 text-[11px] text-slate-500">
                <TbServer size={13} className="text-primary/70" />
                Production
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
});
