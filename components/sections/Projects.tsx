"use client";
import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/lib/data";
import { ExternalLink, Github } from "lucide-react";

interface ProjectItem {
  title: string;
  category: string;
  description: string;
  problem: string;
  realWorldUse: string;
  stack: string[];
  liveUrl: string;
  githubUrl: string;
}

const ProjectCard = ({ project, index }: { project: ProjectItem; index: number }) => (
  <motion.article
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.08 }}
    className="bg-surface rounded-2xl border border-white/5 p-6 sm:p-8 flex flex-col h-full hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 group shadow-xl"
  >
    <div className="flex items-center justify-between gap-2 mb-3">
      <span className="text-primary text-xs font-semibold tracking-wider uppercase px-2.5 py-1 rounded-md bg-primary/10 border border-primary/20">
        {project.category}
      </span>
      <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-400 font-medium">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Live demo
      </span>
    </div>

    <h3 className="text-xl sm:text-2xl font-bold mb-3 text-white group-hover:text-primary transition-colors">
      {project.title}
    </h3>

    <p className="text-textMuted text-sm mb-5 leading-relaxed">
      {project.description}
    </p>

    <div className="space-y-4 mb-6">
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-white/80 mb-1">Problem solved</h4>
        <p className="text-textMuted text-sm leading-relaxed">{project.problem}</p>
      </div>
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-white/80 mb-1">Real-world use</h4>
        <p className="text-textMuted text-sm leading-relaxed">{project.realWorldUse}</p>
      </div>
    </div>

    <div className="mb-6">
      <h4 className="text-xs font-semibold uppercase tracking-wider text-white/80 mb-2">Tech stack</h4>
      <div className="flex flex-wrap gap-1.5 sm:gap-2">
        {project.stack.map((tech) => (
          <span key={tech} className="px-2.5 py-1 bg-background border border-white/10 rounded-lg text-xs text-gray-300">
            {tech}
          </span>
        ))}
      </div>
    </div>

    <div className="flex items-center gap-3 pt-4 border-t border-white/5 mt-auto">
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-2 text-xs sm:text-sm font-medium text-white hover:text-primary px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
      >
        <Github size={16} /> Source
      </a>
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-2 text-xs sm:text-sm font-medium text-primary px-3 py-1.5 rounded-lg bg-primary/20 hover:bg-primary/30 border border-primary/30 transition-colors"
      >
        <ExternalLink size={16} /> Live demo
      </a>
    </div>
  </motion.article>
);

export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 w-full">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Featured Projects</h2>
        <p className="text-textMuted">A selection of deployed projects with public source code, the problem each addresses, and how people can use it.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PORTFOLIO_DATA.projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
