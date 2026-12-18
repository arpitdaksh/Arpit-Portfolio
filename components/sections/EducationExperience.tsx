"use client";
import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/lib/data";
import { GraduationCap, Briefcase, MapPin } from "lucide-react";

export default function EducationExperience() {
  const { education, experience } = PORTFOLIO_DATA;

  return (
    <section id="education" className="max-w-6xl mx-auto px-6 w-full">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Experience &amp; Education</h2>
        <p className="text-textMuted">My professional internships, technical training, and academic background.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
        {/* Experience Column */}
        <div className="bg-surface/50 border border-white/5 rounded-3xl p-6 sm:p-8">
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <div className="p-2 bg-primary/20 text-primary rounded-xl">
              <Briefcase size={20} />
            </div>
            Experience &amp; Trainings
          </h3>
          <div className="space-y-8 relative before:content-[''] before:absolute before:left-[17px] before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-primary before:via-indigo-500 before:to-transparent">
            {experience.map((exp, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, x: -15 }} 
                whileInView={{ opacity: 1, x: 0 }} 
                viewport={{ once: true }} 
                transition={{ duration: 0.4, delay: idx * 0.1 }} 
                className="relative pl-10"
              >
                {/* Glow Bullet */}
                <div className="absolute left-[11px] top-1.5 w-3.5 h-3.5 rounded-full bg-background border-2 border-primary shadow-sm shadow-primary" />
                
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide mb-1.5 border border-primary/20">
                  {exp.period}
                </span>
                
                <h4 className="text-lg sm:text-xl font-bold text-white">{exp.role}</h4>
                <div className="text-sm text-gray-300 font-medium mb-2">
                  {exp.organization} &bull; <span className="text-textMuted">{exp.type}</span>
                </div>
                <p className="text-textMuted text-sm leading-relaxed">{exp.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education Column */}
        <div className="bg-surface/50 border border-white/5 rounded-3xl p-6 sm:p-8">
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <div className="p-2 bg-secondary/20 text-secondary rounded-xl">
              <GraduationCap size={20} />
            </div>
            Academic Background
          </h3>
          <div className="space-y-8 relative before:content-[''] before:absolute before:left-[17px] before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-secondary before:via-purple-500 before:to-transparent">
            {education.map((edu, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, x: 15 }} 
                whileInView={{ opacity: 1, x: 0 }} 
                viewport={{ once: true }} 
                transition={{ duration: 0.4, delay: idx * 0.1 }} 
                className="relative pl-10"
              >
                {/* Glow Bullet */}
                <div className="absolute left-[11px] top-1.5 w-3.5 h-3.5 rounded-full bg-background border-2 border-secondary shadow-sm shadow-secondary" />
                
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary text-xs font-semibold tracking-wide mb-1.5 border border-secondary/20">
                  {edu.period}
                </span>
                
                <h4 className="text-lg sm:text-xl font-bold text-white">{edu.degree}</h4>
                <div className="text-sm text-gray-300 font-medium mb-1">{edu.institution}</div>
                {edu.location && (
                  <div className="text-xs text-textMuted flex items-center gap-1 mb-2">
                    <MapPin size={12} /> {edu.location}
                  </div>
                )}
                <div className="inline-flex items-center px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-semibold text-emerald-400">
                  {edu.status}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
