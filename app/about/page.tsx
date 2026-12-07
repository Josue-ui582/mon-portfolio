import { AboutSection } from '@/components/sections/about';
import { SkillsSection } from '@/components/sections/skills';
import { ExperienceSection } from '@/components/sections/experience';
import { EducationSection } from '@/components/sections/education';

export default function AboutPage() {
  return (
    <div className="pt-16">
      <AboutSection asPage />
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
    </div>
  );
}
