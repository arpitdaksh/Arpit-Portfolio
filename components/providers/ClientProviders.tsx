"use client";
import React from "react";
import { ResumeModalProvider } from "@/lib/resume-context";
import ResumeModal from "@/components/ui/ResumeModal";

export default function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <ResumeModalProvider>
      {children}
      <ResumeModal />
    </ResumeModalProvider>
  );
}
