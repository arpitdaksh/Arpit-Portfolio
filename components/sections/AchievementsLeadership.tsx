"use client";
import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/lib/data";
import { Award, Users, CheckCircle2 } from "lucide-react";

export default function AchievementsLeadership() {
  const { achievements, positionsOfResponsibility } = PORTFOLIO_DATA;

  return (
    <section id="achievements" className="max-w-6xl mx-auto px-6 w-full">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Achievements &amp; Leadership</h2>
        <p className="text-textMuted">Recognitions, certifications, and active campus leadership roles.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Achievements Column */}
        <div className="bg-surface/50 border border-white/5 rounded-3xl p-6 sm:p-8 space-y-6">
          <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3">
            <div className="p-2 bg-primary/20 text-primary rounded-xl">
              <Award size={20} />
            </div>
            Key Honors &amp; Achievements
          </h3>
          <div className="space-y-4">
            {achievements.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-surface border border-white/5 rounded-2xl p-5 hover:border-primary/40 transition-colors shadow-md"
              >
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="text-primary mt-1 shrink-0" size={18} />
                  <div>
                    <h4 className="text-base sm:text-lg font-semibold text-white mb-1">{item.title}</h4>
                    <p className="text-textMuted text-xs sm:text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Positions of Responsibility Column */}
        <div className="bg-surface/50 border border-white/5 rounded-3xl p-6 sm:p-8 space-y-6">
          <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3">
            <div className="p-2 bg-indigo-500/20 text-indigo-400 rounded-xl">
              <Users size={20} />
            </div>
            Leadership &amp; Contributions
          </h3>
          <div className="space-y-4">
            {positionsOfResponsibility.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-surface border border-white/5 rounded-2xl p-5 hover:border-indigo-400/40 transition-colors shadow-md"
              >
                <div className="flex items-start gap-3.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-400 mt-2 shrink-0 shadow-sm shadow-indigo-400/50" />
                  <div>
                    <h4 className="text-base sm:text-lg font-semibold text-white mb-1">{item.role}</h4>
                    <p className="text-textMuted text-xs sm:text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
