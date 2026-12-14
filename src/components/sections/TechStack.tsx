"use client";

import React, { useState } from "react";

import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";
import {
  TbCode,
  TbServer,
  TbLayout,
  TbDatabase,
  TbShieldLock,
  TbCloud,
  TbSparkles,
  TbBug,
} from "react-icons/tb";
import { cn } from "@/lib/utils";

const categoryIcons: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  Languages: TbCode,
  "Backend & APIs": TbServer,
  Frontend: TbLayout,
  "Databases & Caching": TbDatabase,
  "Messaging & Security": TbShieldLock,
  "Architecture & DevOps": TbCloud,
  "AI & LLM": TbSparkles,
  "Testing & Tools": TbBug,
};

const filterGroups = [
  { label: "All", categories: null },
  {
    label: "Backend & Data",
    categories: ["Languages", "Backend & APIs", "Databases & Caching"],
  },
  {
    label: "Frontend",
    categories: ["Languages", "Frontend"],
  },
  {
    label: "Cloud, AI & Security",
    categories: [
      "Messaging & Security",
      "Architecture & DevOps",
      "AI & LLM",
      "Testing & Tools",
    ],
  },
];

const SkillCategory = React.memo(function SkillCategory({
  title,
  skills,
  index,
}: {
  title: string;
  skills: string[];
  index: number;
}) {
  const Icon = categoryIcons[title] || TbCode;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      className="group bg-slate-900/50 backdrop-blur-sm p-5 rounded-2xl border border-slate-800/90 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all"
    >
      <div className="flex items-center gap-2.5 mb-3.5 border-b border-slate-800/80 pb-2.5">
        <span className="p-1.5 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
          <Icon size={18} />
        </span>
        <h3 className="text-base font-semibold text-slate-200">{title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-2.5 py-1 bg-slate-800/80 border border-slate-700/50 text-slate-300 text-xs font-medium rounded-full hover:bg-primary/15 hover:border-primary/40 hover:text-primary transition-colors cursor-default"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
});

export const TechStack = React.memo(function TechStack() {
  const [activeFilter, setActiveFilter] = useState("All");

  const currentGroup = filterGroups.find((f) => f.label === activeFilter);
  const visibleSkills = currentGroup?.categories
    ? portfolioData.skills.filter((s) =>
        currentGroup.categories!.includes(s.category)
      )
    : portfolioData.skills;

  return (
    <div className="h-full">
      <SectionHeading
        title="Tech Stack"
        subtitle="Technologies & architecture I work with"
        center={false}
        className="mb-6"
      />

      {/* Interactive Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {filterGroups.map((filter) => {
          const isActive = activeFilter === filter.label;
          return (
            <button
              key={filter.label}
              type="button"
              onClick={() => setActiveFilter(filter.label)}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border cursor-pointer",
                isActive
                  ? "bg-gradient-to-r from-primary to-secondary text-slate-950 border-transparent shadow-sm shadow-primary/20"
                  : "bg-slate-900/60 text-slate-400 border-slate-800 hover:border-primary/40 hover:text-slate-200"
              )}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {visibleSkills.map((group, index) => (
          <SkillCategory
            key={group.category}
            title={group.category}
            skills={group.items}
            index={index}
          />
        ))}
      </div>
    </div>
  );
});
