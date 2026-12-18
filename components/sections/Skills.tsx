"use client";
import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/lib/data";

const SkillCategory = ({ title, skills, delay }: { title: string; skills: string[]; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="bg-surface border border-white/5 rounded-2xl p-6 hover:border-primary/30 transition-colors"
  >
    <h3 className="text-lg font-semibold text-white mb-4 flex items-center justify-between">
      <span>{title}</span>
      <span className="text-xs text-textMuted bg-white/5 px-2 py-0.5 rounded-full">{skills.length}</span>
    </h3>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span
          key={skill}
          className="px-3 py-1.5 bg-background border border-white/10 rounded-lg text-sm text-gray-300 hover:text-white hover:border-primary/40 transition-colors"
        >
          {skill}
        </span>
      ))}
    </div>
  </motion.div>
);

export default function Skills() {
  const { languages, frontend, backend, ai_ml, databases, tools, dsa } = PORTFOLIO_DATA.skills;

  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 w-full">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Technical Skills & Expertise</h2>
        <p className="text-textMuted">Core technologies, libraries, and tools I use to build scalable products.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <SkillCategory title="Programming Languages" skills={languages} delay={0.05} />
        <SkillCategory title="Frontend Development" skills={frontend} delay={0.1} />
        <SkillCategory title="Backend & APIs" skills={backend} delay={0.15} />
        <SkillCategory title="GenAI & Machine Learning" skills={ai_ml} delay={0.2} />
        <SkillCategory title="Databases" skills={databases} delay={0.25} />
        <SkillCategory title="Developer Tools & OS" skills={tools} delay={0.3} />
        <SkillCategory title="Algorithms & Problem Solving" skills={dsa} delay={0.35} />
      </div>
    </section>
  );
}
