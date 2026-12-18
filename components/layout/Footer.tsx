import { PORTFOLIO_DATA } from "@/lib/data";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const { github, linkedin, email } = PORTFOLIO_DATA.personal;
  return (
    <footer className="bg-surface py-12 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h3 className="text-xl font-bold text-white mb-2">Arpit</h3>
          <p className="text-sm text-textMuted max-w-sm">
            Building modern full stack web applications powered by Generative AI, turning ideas into meaningful digital experiences.
          </p>
        </div>
        <div className="flex items-center gap-6">
          <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="text-textMuted hover:text-white transition-colors"><Github size={20} /></a>
          <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="text-textMuted hover:text-white transition-colors"><Linkedin size={20} /></a>
          <a href={`mailto:${email}?subject=Hello%20Arpit%20-%20From%20Portfolio`} aria-label={`Email ${email}`} className="text-textMuted hover:text-white transition-colors" title={`Email ${email}`}><Mail size={20} /></a>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-6 mt-8 pt-8 border-t border-white/5 text-center md:text-left text-sm text-textMuted">
        &copy; {new Date().getFullYear()} Arpit. All rights reserved. Built with Next.js & Tailwind.
      </div>
    </footer>
  );
}
