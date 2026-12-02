"use client";

import React, { useState } from "react";
import type { ProjectItem } from "@/content/projects";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { ProjectModal } from "@/components/ProjectModal";
import { Toast } from "@/components/Toast";

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  return (
    <>
      <Navbar />

      <main>
        <HeroSection />
        <ProjectShowcase onSelectProject={setSelectedProject} />
        <ContactSection onShowToast={setToastMessage} />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </>
  );
}
