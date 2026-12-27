import React from "react";
import type { Metadata } from "next";
import { CurrencyProvider } from "@/components/providers/CurrencyProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { TrackClient } from "@/components/track/TrackClient";

export const metadata: Metadata = {
  title: "Track your enquiry",
  description: "Check the status of your project enquiry using your reference ID and email.",
};

export default async function TrackPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const params = await searchParams;
  return (
    <CurrencyProvider>
      <Navbar />
      <main id="main-content" className="min-h-[70vh] bg-[#f7f5f0]">
        <TrackClient initialRef={params.ref || ""} />
      </main>
      <Footer />
    </CurrencyProvider>
  );
}
