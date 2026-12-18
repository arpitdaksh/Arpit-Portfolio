"use client";
import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Download } from "lucide-react";
import { useResumeModal } from "@/lib/resume-context";

export default function ResumeModal() {
  const { isOpen, closeResume } = useResumeModal();
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    previouslyFocusedRef.current = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    document.body.style.overflow = "hidden";

    const dialog = dialogRef.current;
    const focusable = () => dialog?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])',
    );

    dialog?.querySelector<HTMLElement>("[data-resume-close]")?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeResume();
        return;
      }

      if (event.key !== "Tab") return;
      const items = Array.from(focusable() ?? []);
      if (items.length === 0) {
        event.preventDefault();
        return;
      }

      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (previouslyFocusedRef.current &&
        previouslyFocusedRef.current !== document.body &&
        previouslyFocusedRef.current.isConnected) {
        previouslyFocusedRef.current.focus();
      } else {
        document.querySelector<HTMLElement>('[aria-label="Toggle menu"]')?.focus();
      }
    };
  }, [isOpen, closeResume]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeResume}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-dialog-title"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative w-full max-w-5xl h-[92vh] bg-surface border border-white/10 rounded-2xl flex flex-col shadow-2xl z-10 overflow-hidden"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-surface/90">
              <div className="flex items-center gap-2 sm:gap-3">
                <span id="resume-dialog-title" className="font-semibold text-white text-base sm:text-lg">Arpit&apos;s Resume</span>
                <span className="text-[11px] sm:text-xs bg-primary/20 text-primary px-2.5 py-0.5 rounded-full font-medium border border-primary/30">
                  PDF Preview
                </span>
              </div>
              <div className="flex items-center gap-2 sm:gap-3">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-xs sm:text-sm text-textMuted hover:text-white px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                >
                  <ExternalLink size={15} />
                  <span className="hidden sm:inline">New Tab</span>
                </a>
                <a
                  href="/resume.pdf"
                  download="Arpit_Resume.pdf"
                  className="flex items-center gap-1.5 text-xs sm:text-sm text-white px-3 py-1.5 rounded-lg bg-primary hover:bg-primary/90 transition-colors font-medium shadow-sm"
                >
                  <Download size={15} />
                  <span>Download</span>
                </a>
                <button
                  onClick={closeResume}
                  data-resume-close
                  className="text-textMuted hover:text-white p-2.5 rounded-lg hover:bg-white/10 transition-colors"
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Modal Body: Embedded PDF */}
            <div className="flex-1 w-full h-full bg-[#1e1e24] p-1 sm:p-2">
              <iframe
                src="/resume.pdf#toolbar=1"
                className="w-full h-full rounded-xl border border-white/5"
                title="Arpit's Resume"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
