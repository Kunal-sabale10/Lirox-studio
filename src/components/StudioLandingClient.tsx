"use client";

import React, { useState } from "react";
import type { ServiceOption } from "@/lib/site-config";
import { CurrencyProvider } from "@/components/providers/CurrencyProvider";
import { SmoothScrollProvider, useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgressRail } from "@/components/ui/ScrollProgressRail";
import { HeroSection } from "@/components/hero/HeroSection";
import { ServicesIndexSection } from "@/components/sections/ServicesIndexSection";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { CrmDemoSection } from "@/components/sections/CrmDemoSection";
import { ProcessTimelineSection } from "@/components/sections/ProcessTimelineSection";
import { TechnologyIndexSection } from "@/components/sections/TechnologyIndexSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { InquirySection } from "@/components/sections/InquirySection";
import type { WizardPreset } from "@/components/lead/LeadWizard";

function LandingInner({ initialService }: { initialService?: ServiceOption }) {
  const { scrollTo } = useSmoothScroll();
  const [preset, setPreset] = useState<WizardPreset | null>(
    initialService ? { service: initialService, stamp: 1 } : null
  );

  const handleSelectService = (service: ServiceOption) => {
    setPreset({ service, stamp: Date.now() });
    scrollTo("#inquire", -64);
  };

  return (
    <>
      <Navbar />
      <ScrollProgressRail />
      <main id="main-content">
        <HeroSection />
        <ServicesIndexSection onSelectService={handleSelectService} />
        <SelectedWorkSection />
        <CrmDemoSection />
        <ProcessTimelineSection />
        <TechnologyIndexSection />
        <AboutSection />
        <InquirySection preset={preset} />
      </main>
      <Footer />
    </>
  );
}

export function StudioLandingClient({
  initialService,
}: {
  initialService?: ServiceOption;
}) {
  return (
    <CurrencyProvider>
      <SmoothScrollProvider>
        <LandingInner initialService={initialService} />
      </SmoothScrollProvider>
    </CurrencyProvider>
  );
}
