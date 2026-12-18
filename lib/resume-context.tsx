"use client";
import React, { createContext, useCallback, useContext, useMemo, useState } from "react";

interface ResumeModalContextType {
  isOpen: boolean;
  openResume: () => void;
  closeResume: () => void;
}

const ResumeModalContext = createContext<ResumeModalContextType>({
  isOpen: false,
  openResume: () => {},
  closeResume: () => {},
});

export const ResumeModalProvider = ({ children }: { children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const openResume = useCallback(() => setIsOpen(true), []);
  const closeResume = useCallback(() => setIsOpen(false), []);
  const value = useMemo(() => ({ isOpen, openResume, closeResume }), [isOpen, openResume, closeResume]);

  return (
    <ResumeModalContext.Provider value={value}>
      {children}
    </ResumeModalContext.Provider>
  );
};

export const useResumeModal = () => useContext(ResumeModalContext);
