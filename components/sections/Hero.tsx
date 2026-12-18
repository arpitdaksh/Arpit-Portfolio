"use client";
import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/lib/data";
import { ArrowRight, Github, Linkedin, FileText, Sparkles, Code2, Award, Terminal, Download } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useResumeModal } from "@/lib/resume-context";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  const { name, fullName, role, tagline, description, github, linkedin } = PORTFOLIO_DATA.personal;
  const { openResume } = useResumeModal();

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-24 pb-16 relative overflow-hidden">
      {/* Layered background glows */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[160px] -z-10 pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[160px] -z-10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-indigo-500/5 rounded-full blur-[80px] -z-10 pointer-events-none" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left z-10">

            {/* Status Pill */}
            <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/8 border border-emerald-500/20 text-xs text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for Full Stack &amp; GenAI Roles
            </motion.div>

            {/* Heading */}
            <motion.div {...fadeUp(0.1)} className="space-y-3">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.05]">
                Hi, I&apos;m{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-indigo-400 to-secondary animate-gradient-x">
                  {name}
                </span>
                <span className="text-primary">.</span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-gray-200">{role}</p>
              <p className="text-base sm:text-lg text-primary/80 font-medium">{tagline}</p>
            </motion.div>

            {/* Bio */}
            <motion.p {...fadeUp(0.2)} className="text-base sm:text-lg text-textMuted max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {description}
            </motion.p>

            {/* Skill Pills */}
            <motion.div {...fadeUp(0.3)} className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs text-gray-400">
              {[
                { icon: Code2, label: "React & Next.js" },
                { icon: Terminal, label: "Python & GenAI" },
                { icon: Award, label: "150+ LeetCode" },
              ].map(({ icon: Icon, label }) => (
                <span key={label} className="px-3 py-1.5 rounded-lg bg-surface border border-white/8 flex items-center gap-1.5 hover:border-primary/30 hover:text-white transition-colors duration-200">
                  <Icon size={13} className="text-primary" /> {label}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div {...fadeUp(0.4)} className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <Link
                href="#projects"
                className="group px-6 py-3.5 bg-white text-background rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg shadow-white/10 flex items-center gap-2"
              >
                Explore Projects
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              <button
                onClick={openResume}
                className="group px-6 py-3.5 bg-surface border border-white/10 rounded-xl font-medium hover:bg-primary/10 hover:border-primary/40 transition-all duration-300 flex items-center gap-2 text-white shadow-lg shadow-black/20 cursor-pointer"
              >
                <FileText size={18} className="text-primary" /> View Resume
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div {...fadeUp(0.5)} className="flex items-center justify-center lg:justify-start gap-4 pt-1 text-textMuted">
              <span className="text-xs uppercase tracking-wider text-gray-500 font-semibold">Connect:</span>
              {[
                { href: github, icon: Github, label: "GitHub Profile" },
                { href: linkedin, icon: Linkedin, label: "LinkedIn Profile" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="p-2.5 rounded-xl bg-surface border border-white/8 hover:text-white hover:border-primary/50 hover:bg-primary/10 transition-all duration-200"
                >
                  <Icon size={18} />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center items-center relative"
          >
            <div className="relative w-full max-w-[300px] sm:max-w-[340px]">

              {/* Animated gradient ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-2 rounded-3xl opacity-20 -z-10"
                style={{
                  background: "conic-gradient(from 0deg, #8B5CF6, #6366F1, #06b6d4, #8B5CF6)",
                  filter: "blur(16px)",
                }}
              />

              {/* Static soft glow */}
              <div className="absolute -inset-1 bg-gradient-to-tr from-primary/40 via-indigo-500/30 to-purple-400/40 rounded-3xl blur-lg opacity-30 -z-10" />

              {/* Photo Card */}
              <div className="relative rounded-3xl overflow-hidden bg-surface border border-white/10 p-2 shadow-2xl shadow-primary/10">
                <div className="relative rounded-2xl overflow-hidden aspect-[3/4] bg-gradient-to-b from-gray-800 to-gray-900">
                  <Image
                    src="/profile.jpg"
                    alt={fullName || name}
                    width={782}
                    height={1024}
                    priority
                    className="w-full h-full object-cover object-top hover:scale-[1.03] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent pointer-events-none" />

                  {/* Name overlay */}
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-background/80 backdrop-blur-lg border border-white/10 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-textMuted uppercase tracking-widest font-semibold">Engineer</p>
                      <p className="text-sm font-bold text-white">{fullName || "Arpit Daksh"}</p>
                    </div>
                    <span className="text-[11px] px-2.5 py-1 rounded-full bg-primary/20 text-primary border border-primary/30 font-semibold">
                      SIET &apos;27
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1 */}
              <motion.div
                initial={{ opacity: 0, x: 20, y: -10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="absolute -top-4 -right-3 sm:-right-6 bg-surface/95 backdrop-blur-md border border-white/10 px-3.5 py-2.5 rounded-2xl shadow-xl flex items-center gap-2.5 z-20"
              >
                <div className="p-1.5 bg-primary/20 text-primary rounded-xl">
                  <Sparkles size={15} />
                </div>
                <div>
                  <p className="text-[9px] text-gray-400 leading-none uppercase tracking-wider">Specialization</p>
                  <p className="text-xs font-bold text-white leading-tight mt-0.5">GenAI &amp; Full Stack</p>
                </div>
              </motion.div>

              {/* Floating Badge 2 */}
              <motion.div
                initial={{ opacity: 0, x: -20, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 0.65 }}
                className="absolute -bottom-5 -left-3 sm:-left-6 bg-surface/95 backdrop-blur-md border border-white/10 px-3.5 py-2.5 rounded-2xl shadow-xl flex items-center gap-2.5 z-20"
              >
                <div className="p-1.5 bg-emerald-500/20 text-emerald-400 rounded-xl">
                  <Award size={15} />
                </div>
                <div>
                  <p className="text-[9px] text-gray-400 leading-none uppercase tracking-wider">Problem Solving</p>
                  <p className="text-xs font-bold text-white leading-tight mt-0.5">150+ LeetCode</p>
                </div>
              </motion.div>

              {/* Floating Badge 3 — Download resume */}
              <motion.button
                onClick={openResume}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute top-1/2 -right-3 sm:-right-7 -translate-y-1/2 bg-primary/90 backdrop-blur-md px-3 py-2.5 rounded-2xl shadow-xl shadow-primary/30 flex items-center gap-2 z-20 cursor-pointer hover:bg-primary transition-colors"
              >
                <Download size={14} className="text-white" />
                <span className="text-xs font-bold text-white">CV</span>
              </motion.button>

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
