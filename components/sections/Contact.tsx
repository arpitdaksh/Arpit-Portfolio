"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/lib/data";
import { Mail, MapPin, Github, Linkedin, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

// Web3Forms access key — form submissions are delivered to arpit19411@gmail.com
const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const { email, location, github, linkedin } = PORTFOLIO_DATA.personal;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus("error");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Portfolio Contact from ${formData.name}`,
          from_name: formData.name,
          email: formData.email,
          message: formData.message,
          botcheck: "",
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 w-full">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true }} 
        transition={{ duration: 0.5 }}
      >
        <div className="mb-8 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-2">Get In Touch</h2>
          <p className="text-textMuted">
            I&apos;m currently open to new Full Stack and GenAI internship/full-time opportunities. Feel free to reach out directly!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-surface p-6 sm:p-10 lg:p-12 rounded-3xl border border-white/5 shadow-2xl">
          {/* Contact Info (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-bold text-white mb-4">Contact Information</h3>
            
            <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-white/5 border border-white/5">
              <div className="p-2.5 bg-primary/20 rounded-xl text-primary shrink-0">
                <Mail size={20} />
              </div>
              <div className="overflow-hidden">
                <h4 className="text-xs text-textMuted uppercase tracking-wider font-semibold mb-0.5">Direct Email</h4>
                <a href={`https://mail.google.com/mail/?view=cm&to=${email}&su=Hello%20Arpit%20-%20From%20Portfolio`} target="_blank" rel="noreferrer" className="text-white hover:text-primary transition-colors text-sm font-medium break-all">{email}</a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-white/5 border border-white/5">
              <div className="p-2.5 bg-emerald-500/20 rounded-xl text-emerald-400 shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <h4 className="text-xs text-textMuted uppercase tracking-wider font-semibold mb-0.5">Location</h4>
                <p className="text-white text-sm font-medium">{location}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-white/5 border border-white/5">
              <div className="p-2.5 bg-indigo-500/20 rounded-xl text-indigo-400 shrink-0">
                <Linkedin size={20} />
              </div>
              <div className="overflow-hidden">
                <h4 className="text-xs text-textMuted uppercase tracking-wider font-semibold mb-0.5">LinkedIn Profile</h4>
                <a href={linkedin} target="_blank" rel="noreferrer" className="text-white hover:text-primary transition-colors text-sm font-medium break-all">
                  arpit-daksh-6750362b5
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-white/5 border border-white/5">
              <div className="p-2.5 bg-purple-500/20 rounded-xl text-purple-400 shrink-0">
                <Github size={20} />
              </div>
              <div className="overflow-hidden">
                <h4 className="text-xs text-textMuted uppercase tracking-wider font-semibold mb-0.5">GitHub Repositories</h4>
                <a href={github} target="_blank" rel="noreferrer" className="text-white hover:text-primary transition-colors text-sm font-medium">
                  github.com/arpitdaksh
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-background/50 border border-white/5 p-6 sm:p-8 rounded-2xl flex flex-col justify-between">
            <h3 className="text-xl font-bold text-white mb-4">Send a Message</h3>
            
            {!WEB3FORMS_ACCESS_KEY && (
              <p className="mb-4 rounded-lg border border-white/10 bg-white/5 p-3 text-sm text-textMuted">
                The message form needs a Web3Forms access key. Please use the direct email link while the form is being configured.
              </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs text-textMuted uppercase tracking-wider font-semibold mb-1.5">
                    Your Name
                  </label>
                  <input 
                    id="contact-name"
                    type="text" 
                    placeholder="e.g. John Doe" 
                    required
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs text-textMuted uppercase tracking-wider font-semibold mb-1.5">
                    Your Email
                  </label>
                  <input 
                    id="contact-email"
                    type="email" 
                    placeholder="e.g. john@example.com" 
                    required
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs text-textMuted uppercase tracking-wider font-semibold mb-1.5">
                  Message
                </label>
                <textarea 
                  id="contact-message"
                  placeholder="Tell me about your project, team, or opportunity..." 
                  required
                  rows={4}
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all text-sm resize-none"
                />
              </div>

              <button 
                type="submit" 
                disabled={status === "submitting" || !WEB3FORMS_ACCESS_KEY}
                className={`w-full font-bold rounded-xl px-4 py-3.5 transition-all disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm shadow-lg cursor-pointer ${
                  status === "success"
                    ? "bg-emerald-500/20 border border-emerald-500/40 text-emerald-400"
                    : status === "error"
                    ? "bg-red-500/20 border border-red-500/40 text-red-400"
                    : "bg-white text-background hover:bg-gray-200 shadow-white/5 disabled:opacity-70"
                }`}
              >
                {status === "submitting" ? (
                  <span className="flex items-center gap-2">
                    <Loader2 size={16} className="animate-spin" /> Sending...
                  </span>
                ) : status === "success" ? (
                  <span className="flex items-center gap-2">
                    <CheckCircle2 size={18} /> Message Sent! I&apos;ll get back to you soon.
                  </span>
                ) : status === "error" ? (
                  <span className="flex items-center gap-2">
                    <AlertCircle size={18} /> Failed to send. Try emailing directly.
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Send Message <Send size={16} />
                  </span>
                )}
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
}



