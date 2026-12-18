"use client";
import React, { createContext, useContext, useState } from "react";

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

  return (
    <ResumeModalContext.Provider
      value={{
        isOpen,
        openResume: () => setIsOpen(true),
        closeResume: () => setIsOpen(false),
      }}
    >
      {children}
    </ResumeModalContext.Provider>
  );
};

export const useResumeModal = () => useContext(ResumeModalContext);
