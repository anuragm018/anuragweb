import React from 'react';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import Journey from './components/Journey';
import TechStack from './components/TechStack';
import SkillPhilosophy from './components/SkillPhilosophy';
import EduSphereSpotlight from './components/EduSphereSpotlight';
import OtherProjects from './components/OtherProjects';
import DeveloperStats from './components/DeveloperStats';
import EducationAndCertifications from './components/EducationAndCertifications';
import CurrentlyExploring from './components/CurrentlyExploring';
import ProblemSolving from './components/ProblemSolving';
import GitHubIntegration from './components/GitHubIntegration';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import SmoothScroll from './components/SmoothScroll';
import FluidBackground from './components/FluidBackground';

export default function App() {
  return (
    <SmoothScroll>
      <div className="relative bg-[#030712] text-slate-100 min-h-screen font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
        {/* Continuous Fluid Background Mesh Orbs */}
        <FluidBackground />

        {/* Desktop Custom Glowing Cursor */}
        <CustomCursor />

        {/* Floating Header Navbar */}
        <Navbar />

        {/* Main Sections */}
        <main className="relative z-10">
          <Hero />
          <AboutMe />
          <Journey />
          <TechStack />
          <SkillPhilosophy />
          <EduSphereSpotlight />
          <OtherProjects />
          <DeveloperStats />
          <EducationAndCertifications />
          <CurrentlyExploring />
          <ProblemSolving />
          <GitHubIntegration />
          <ContactSection />
        </main>

        {/* Minimal Footer */}
        <Footer />
      </div>
    </SmoothScroll>
  );
}
