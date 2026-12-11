import React from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutBento from "@/components/AboutBento";
import TechStackSection from "@/components/TechStackSection";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { useTheme } from "@/hooks/useTheme";

const Home: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main className="flex-1">
        <HeroSection />
        <AboutBento />
        <TechStackSection />
        <ProjectsShowcase />
        <ExperienceTimeline />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
