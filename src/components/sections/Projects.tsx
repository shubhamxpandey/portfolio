"use client";

import React, { useState, useEffect } from "react";
import { portfolioData, Project } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  TbBrandGithub,
  TbCheck,
  TbExternalLink,
  TbServer,
  TbX,
} from "react-icons/tb";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="pt-10 pb-20">
      <div className="container mx-auto px-4 xl:px-24">
        <SectionHeading
          title="Featured Projects"
          subtitle="Government-scale portals & enterprise platforms I've architected"
          center={false}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {portfolioData.projects.map((project, index) => (
            <div
              key={project.title}
              className={
                index < 2 ? "lg:col-span-3 flex" : "lg:col-span-2 flex"
              }
            >
              <ProjectCard
                project={project}
                index={index}
                onSelect={setSelectedProject}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Architecture Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-950/80 text-slate-300 hover:text-white border border-slate-700 hover:border-primary/50 transition-colors cursor-pointer"
              >
                <TbX size={20} />
              </button>

              <div className="relative aspect-video w-full bg-slate-950">
                <Image
                  src={selectedProject.thumbnail}
                  alt={selectedProject.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
                {selectedProject.subtitle && (
                  <span className="absolute bottom-4 left-6 text-xs font-semibold text-primary bg-slate-950/90 border border-primary/30 px-3 py-1 rounded-full">
                    {selectedProject.subtitle}
                  </span>
                )}
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-slate-100 mb-2">
                    {selectedProject.title}
                  </h3>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">
                    Architecture & Engineering Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.highlights.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                      >
                        <TbCheck
                          size={18}
                          className="text-primary shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium text-slate-200 bg-slate-800 border border-slate-700 px-3 py-1 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                  <div className="flex items-center gap-4">
                    {selectedProject.github && (
                      <Link
                        href={selectedProject.github}
                        target="_blank"
                        className="flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors"
                      >
                        <TbBrandGithub size={18} /> Source Code
                      </Link>
                    )}
                    {selectedProject.link && (
                      <Link
                        href={selectedProject.link}
                        target="_blank"
                        className="flex items-center gap-2 text-sm text-primary hover:text-secondary transition-colors"
                      >
                        <TbExternalLink size={18} /> Live Deployment
                      </Link>
                    )}
                    {!selectedProject.github && !selectedProject.link && (
                      <span className="flex items-center gap-2 text-xs text-slate-400">
                        <TbServer size={16} className="text-primary" />
                        Production Enterprise / Government Deployment
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 px-4 py-2 rounded-lg transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
