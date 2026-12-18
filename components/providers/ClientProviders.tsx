"use client";
import React from "react";
import { MotionConfig } from "framer-motion";
import { ResumeModalProvider } from "@/lib/resume-context";
import ResumeModal from "@/components/ui/ResumeModal";

export default function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ResumeModalProvider>
        {children}
        <ResumeModal />
      </ResumeModalProvider>
    </MotionConfig>
  );
}
