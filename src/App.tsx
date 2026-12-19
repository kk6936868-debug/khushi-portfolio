/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { SkillsSection } from './components/SkillsSection';
import { WorkSection } from './components/WorkSection';
import type { ProjectSlot } from './data/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectSlot | null>(null);

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#FDF9FC] text-[#1F1428]">
        <Navbar />
      <main>
        <HeroSection />

        {/* Subtle editorial divider strip */}
        <div className="border-y border-[#EFE2EB] bg-white/80 py-3.5">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 text-xs font-medium tracking-wide text-[#7A3E65] sm:justify-between sm:px-6 lg:px-8">
            <span>UGC Ads</span>
            <span aria-hidden="true" className="text-[#D4B7CE]">·</span>
            <span>AI &amp; CGI Commercials</span>
            <span aria-hidden="true" className="text-[#D4B7CE]">·</span>
            <span>Social Content Creation</span>
            <span aria-hidden="true" className="text-[#D4B7CE]">·</span>
            <span>Client Pitching &amp; Sales</span>
            <span aria-hidden="true" className="text-[#D4B7CE]">·</span>
            <span>AI Calling Agents</span>
          </div>
        </div>

        <AboutSection />
        <SkillsSection />
        <WorkSection onSelectProject={setSelectedProject} />
        <BookingSection />
        <ContactSection />
      </main>
      <Footer />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      </div>
    </ErrorBoundary>
  );
}
