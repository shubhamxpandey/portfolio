"use client";

import React from "react";

import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";
import { TbBriefcase, TbMapPin, TbSchool } from "react-icons/tb";

export const ExperienceSection = React.memo(function ExperienceSection() {
  return (
    <div className="h-full">
      <SectionHeading
        title="Experience"
        subtitle="My professional journey"
        center={false}
      />

      <div className="relative border-l-2 border-slate-800 ml-4 pl-7 space-y-6">
        {portfolioData.experience.map((exp, index) => {
          const isCurrent = exp.period.toLowerCase().includes("present");
          return (
            <motion.div
              key={`${exp.company}-${exp.period}`}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {/* Timeline Dot */}
              <span className="absolute -left-[37px] top-6 flex h-5 w-5 items-center justify-center">
                {isCurrent && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-40" />
                )}
                <span className="relative h-4 w-4 rounded-full bg-slate-950 border-2 border-primary" />
              </span>

              <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800/90 hover:border-primary/40 transition-colors rounded-2xl p-5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 gap-2">
                  <h3 className="text-lg font-bold text-slate-100">
                    {exp.role}
                  </h3>
                  <span className="text-xs text-primary font-medium bg-primary/10 border border-primary/20 px-3 py-1 rounded-full w-fit shrink-0">
                    {exp.period}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-3 text-slate-400 text-sm">
                  <span className="flex items-center gap-1.5 font-medium text-slate-300">
                    <TbBriefcase size={15} className="text-primary" />
                    {exp.company}
                  </span>
                  <span className="flex items-center gap-1 text-slate-500 text-xs">
                    <TbMapPin size={14} />
                    {exp.location}
                  </span>
                </div>

                <ul className="list-disc list-outside ml-4 space-y-1.5 text-slate-400 text-sm leading-relaxed">
                  {exp.description.map((desc, i) => (
                    <li key={i}>{desc}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
});

export const EducationSection = React.memo(function EducationSection() {
  return (
    <section id="education" className="pb-16">
      <div className="container mx-auto px-4 xl:px-24">
        <SectionHeading
          title="Education"
          subtitle="Academic background"
          center={false}
          className="mb-8"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioData.education.map((edu) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-800/90 hover:border-primary/40 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                  <TbSchool size={20} className="text-primary shrink-0" />
                  <span>{edu.degree}</span>
                </h3>
                <span className="text-xs text-primary font-medium bg-primary/10 border border-primary/20 px-3 py-1 rounded-full w-fit shrink-0">
                  {edu.period}
                </span>
              </div>
              <p className="text-sm text-slate-400 pl-7">
                {edu.institution} · {edu.location}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});
