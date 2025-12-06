import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import EducationAwardsSection from "@/components/EducationAwardsSection";
import KnowledgeSharingSection from "@/components/KnowledgeSharingSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <Hero />
      <SkillsSection />
      <ExperienceSection />
      <EducationAwardsSection />
      <KnowledgeSharingSection />
      <ContactSection />
    </main>
  );
}
