"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio";
import { motion } from "framer-motion";
import { TbArrowRight, TbDownload, TbMapPin } from "react-icons/tb";
import Link from "next/link";
import Image from "next/image";
import { SocialIcons } from "@/components/ui/SocialIcons";

export const HeroSection = React.memo(function HeroSection() {
  const handleScrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState(null, "", window.location.pathname);
    }
  };

  return (
    <section
      id="about"
      className="flex flex-col justify-start relative pt-10 md:pt-14 pb-12"
    >
      {/* Background Gradients */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10 opacity-50" />
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl -z-10 opacity-50" />

      <div className="container mx-auto px-4 xl:px-24 z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-1 lg:flex-[1.2] text-center lg:text-left"
          >
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-5">
              <div className="inline-flex items-center gap-2 text-primary font-medium tracking-wide bg-primary/10 border border-primary/25 px-3.5 py-1.5 rounded-full text-xs sm:text-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                <span>Open to Opportunities</span>
              </div>

              <div className="inline-flex items-center gap-1.5 text-slate-300 font-medium bg-slate-900/70 border border-slate-800 px-3.5 py-1.5 rounded-full text-xs sm:text-sm">
                <TbMapPin size={15} className="text-secondary" />
                <span>{portfolioData.location}</span>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold text-slate-100 mb-3 tracking-tight">
              {portfolioData.name}
            </h1>
            <h2 className="text-xl sm:text-2xl xl:text-3xl mb-2 bg-gradient-to-r from-primary via-slate-100 to-secondary bg-clip-text text-transparent font-semibold">
              {portfolioData.headline}
            </h2>
            <p className="text-sm font-mono text-primary/90 mb-5 tracking-wide">
              {portfolioData.stackLine}
            </p>

            <p className="text-base md:text-lg text-slate-400 mb-7 leading-relaxed max-w-2xl mx-auto lg:mx-0 text-justify lg:text-left">
              {portfolioData.about}
            </p>

            {/* Key Impact Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8 max-w-2xl mx-auto lg:mx-0">
              {portfolioData.stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.1 + idx * 0.06 }}
                  className="bg-slate-900/60 backdrop-blur-md border border-slate-800/90 hover:border-primary/40 hover:-translate-y-0.5 transition-all rounded-xl px-4 py-3 text-center lg:text-left shadow-sm"
                >
                  <p className="text-xl md:text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5 whitespace-nowrap">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col items-center lg:items-start gap-7">
              {/* Social Media Icons */}
              <SocialIcons variant="default" />

              {/* Buttons */}
              <div className="flex flex-row flex-wrap items-center justify-center lg:justify-start gap-4">
                <Link
                  href="#projects"
                  onClick={handleScrollToProjects}
                  className="min-w-[176px] group px-6 py-3 bg-gradient-to-r from-primary to-secondary text-slate-950 font-bold rounded-full hover:shadow-lg hover:shadow-primary/25 transition-all flex items-center justify-center gap-2"
                >
                  Explore Projects{" "}
                  <TbArrowRight
                    size={20}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>

                <Link
                  href="/files/resume.pdf"
                  target="_blank"
                  className="min-w-[176px] px-6 py-3 border border-slate-700 bg-slate-900/60 backdrop-blur-sm text-slate-200 font-bold rounded-full hover:bg-slate-800 hover:border-primary/40 transition-all flex items-center justify-center gap-2"
                >
                  Resume <TbDownload size={20} />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex-1 flex justify-center lg:justify-end"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 group perspective-1000">
              {/* Deep Glow Background */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-secondary/40 rounded-[2rem] rotate-6 scale-105 blur-2xl opacity-45 group-hover:opacity-70 transition-all duration-500" />

              {/* Second Layer (Rotated Card) */}
              <div className="absolute inset-0 bg-slate-800/80 backdrop-blur-sm rounded-[2rem] rotate-3 border border-white/10 group-hover:rotate-6 transition-transform duration-500" />

              {/* Main Image Container with Gradient Border */}
              <div className="relative w-full h-full rounded-[2rem] p-[2px] bg-gradient-to-br from-primary to-secondary -rotate-3 group-hover:rotate-0 transition-transform duration-500 shadow-2xl">
                <div className="w-full h-full rounded-[calc(2rem-2px)] overflow-hidden bg-slate-900 relative">
                  <div className="w-full h-full flex items-center justify-center text-slate-500 bg-slate-900 relative">
                    <Image
                      src={portfolioData.profileImage}
                      alt={portfolioData.name}
                      fill
                      sizes="(max-width: 768px) 256px, (max-width: 1024px) 320px, 384px"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      priority
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = "none";
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
});
