"use client";
import { motion } from "framer-motion";
import { GraduationCap, Code2, Bot, MapPin } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: GraduationCap,
      title: "Education",
      desc: "B.Tech in Computer Engineering (GPA: 8.0 / 10)",
      sub: "SIET Nilokheri (Karnal)",
      color: "text-primary"
    },
    {
      icon: Code2,
      title: "Full Stack Development",
      desc: "React, Next.js, Node.js, Express, Tailwind CSS",
      sub: "Scalable Web Architectures",
      color: "text-indigo-400"
    },
    {
      icon: Bot,
      title: "Generative AI & LLMs",
      desc: "Prompt Engineering, RAG, LLMs, Scikit-learn",
      sub: "Samsung Innovation Campus Certified",
      color: "text-emerald-400"
    },
    {
      icon: MapPin,
      title: "Location & Availability",
      desc: "Panipat, Haryana, India",
      sub: "Open to Remote & Onsite Roles",
      color: "text-amber-400"
    }
  ];

  return (
    <section id="about" className="max-w-6xl mx-auto px-6 w-full">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true }} 
        transition={{ duration: 0.5 }}
      >
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">About Me</h2>
          <p className="text-textMuted">A blend of computer science foundations and hands-on modern software engineering.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Narrative (7 cols) */}
          <div className="lg:col-span-7 bg-surface border border-white/5 rounded-2xl p-6 sm:p-8 space-y-5 text-textMuted leading-relaxed text-base sm:text-lg shadow-xl">
            <p>
              I am a final-year Computer Engineering student at <span className="text-white font-medium">State Institute of Engineering &amp; Technology (SIET) Nilokheri</span>, driven by a passion for architecting resilient, production-grade applications.
            </p>
            <p>
              My expertise spans modern <span className="text-white font-medium">Full Stack Web Development</span> with a strong focus on <span className="text-white font-medium">Generative AI</span>. I enjoy working across the stack — from crafting fluid, accessible user interfaces with React and Next.js to engineering robust backend REST APIs and database pipelines.
            </p>
            <p>
              Recently, my primary technical focus has been building <span className="text-white font-medium">Generative AI</span> applications — implementing Retrieval-Augmented Generation (RAG) architectures, integrating LLMs, and shipping GenAI-powered tools like automated interview platforms and clinical triage systems.
            </p>
          </div>

          {/* Highlights & Facts (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div 
                  key={idx}
                  className="bg-surface border border-white/5 hover:border-primary/30 p-5 rounded-2xl transition-colors shadow-lg flex items-start gap-4"
                >
                  <div className={`p-2.5 rounded-xl bg-white/5 ${item.color} shrink-0`}>
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-sm mb-1">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-gray-300 font-medium leading-snug">{item.desc}</p>
                    <p className="text-xs text-textMuted mt-1">{item.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
