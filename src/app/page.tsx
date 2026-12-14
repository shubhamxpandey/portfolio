import { HeroSection } from "@/components/sections/Hero";
import { TechStack } from "@/components/sections/TechStack";
import {
  ExperienceSection,
  EducationSection,
} from "@/components/sections/Experience";
import { ProjectsSection } from "@/components/sections/Projects";
import { ContactSection } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      <HeroSection />

      <section className="py-16">
        <div className="container mx-auto px-4 xl:px-24">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
            <div id="experience" className="w-full lg:flex-1">
              <ExperienceSection />
            </div>
            <div id="skills" className="w-full lg:flex-1">
              <TechStack />
            </div>
          </div>
        </div>
      </section>

      <EducationSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  );
}
