import React from "react";
import type { Metadata } from "next";
import { CurrencyProvider } from "@/components/providers/CurrencyProvider";
import { Navbar } from "@/components/layout/Navbar";
import { AdminClient } from "@/components/admin/AdminClient";

export const metadata: Metadata = {
  title: "Admin console",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <CurrencyProvider>
      <Navbar />
      <main id="main-content" className="min-h-[80vh] bg-[#f7f5f0]">
        <AdminClient />
      </main>
    </CurrencyProvider>
  );
}
