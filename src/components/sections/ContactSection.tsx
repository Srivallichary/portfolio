"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Send, Mail, Globe, AtSign, Rss, CheckCircle, AlertCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2, "At least 2 characters"),
  email: z.string().email("Enter a valid email"),
  subject: z.string().min(5, "At least 5 characters"),
  message: z.string().min(20, "At least 20 characters"),
});
type FormData = z.infer<typeof schema>;

const SOCIALS = [
  { icon: Globe, href: "https://github.com/kammarisrivalli",          label: "GitHub",   gradient: "linear-gradient(135deg,#1d1d1f,#6e6e73)" },
  { icon: AtSign, href: "https://twitter.com",                        label: "Twitter",  gradient: "linear-gradient(135deg,#34aadc,#0071e3)" },
  { icon: Rss,    href: "https://linkedin.com/in/srivalli-kammari",   label: "LinkedIn", gradient: "linear-gradient(135deg,#0071e3,#34aadc)" },
  { icon: Mail,   href: "mailto:kammarisrivallichary@gmail.com",      label: "Email",    gradient: "linear-gradient(135deg,#ff375f,#ff9f0a)" },
];

const inputBase: React.CSSProperties = {
  width: "100%", padding: "0.75rem 1rem", borderRadius: "12px",
  background: "rgba(255,255,255,0.72)", backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  border: "1px solid rgba(255,255,255,0.80)",
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.9), 0 1px 4px rgba(0,0,0,0.04)",
  fontSize: "0.9375rem", color: "#1d1d1f", outline: "none",
  transition: "border-color 0.2s, box-shadow 0.2s", fontFamily: "inherit",
};

export default function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [state, setState] = useState<"idle"|"loading"|"success"|"error">("idle");

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setState("loading");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (res.ok) { setState("success"); reset(); setTimeout(() => setState("idle"), 5000); }
      else { setState("error"); setTimeout(() => setState("idle"), 4000); }
    } catch { setState("error"); setTimeout(() => setState("idle"), 4000); }
  };

  return (
    <section ref={ref} id="contact" className="section bg-gradient-section">
      <div className="container">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 22 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.65 }} style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div className="label" style={{ marginBottom: "0.75rem" }}>Contact</div>
          <h2 className="text-headline" style={{ marginBottom: "1rem" }}>Let&apos;s work together</h2>
          <p style={{ fontSize: "1.0625rem", color: "#6e6e73", maxWidth: "480px", margin: "0 auto", lineHeight: 1.65 }}>
            Looking to hire a developer, collaborate on a project, or just want to connect? I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem", maxWidth: "900px", margin: "0 auto" }}>

          {/* Info panel */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.65, delay: 0.1 }} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

            {/* Contact card — iridescent */}
            <div className="glass-iridescent" style={{ padding: "1.75rem" }}>
              <div className="label" style={{ marginBottom: "1rem" }}>Get in touch</div>
              <p style={{ fontSize: "0.9375rem", color: "#6e6e73", lineHeight: 1.65, marginBottom: "1.25rem" }}>
                Open to full-time roles, freelance projects, and internships. Usually respond within 24 hours.
              </p>
              <a href="mailto:kammarisrivallichary@gmail.com" style={{ display: "flex", alignItems: "center", gap: "0.625rem", fontSize: "0.9375rem", color: "#0071e3", textDecoration: "none", fontWeight: 500 }}>
                <Mail size={15} /> kammarisrivallichary@gmail.com
              </a>
            </div>

            {/* Social links — gradient glass */}
            <div className="glass-card-gradient" style={{ padding: "1.5rem" }}>
              <div className="label" style={{ marginBottom: "1rem" }}>Find me on</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.625rem" }}>
                {SOCIALS.map(({ icon: Icon, href, label, gradient }) => (
                  <motion.a key={label} href={href} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}
                    style={{ display: "flex", alignItems: "center", gap: "0.625rem", padding: "0.625rem 0.875rem", borderRadius: "12px", background: "rgba(255,255,255,0.62)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.75)", fontSize: "0.875rem", color: "#1d1d1f", textDecoration: "none", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.9)" }}
                    aria-label={label}>
                    <div style={{ width: "24px", height: "24px", borderRadius: "7px", background: gradient, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Icon size={12} color="#fff" />
                    </div>
                    <span style={{ color: "#6e6e73", fontSize: "0.8125rem" }}>{label}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="glass-card" style={{ padding: "1rem 1.25rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "linear-gradient(135deg,#30d158,#34c759)", boxShadow: "0 0 0 3px rgba(48,209,88,0.20)", flexShrink: 0 }} />
              <span style={{ fontSize: "0.875rem", color: "#6e6e73" }}>Available for new projects</span>
            </div>
          </motion.div>

          {/* Form — iridescent glass */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.65, delay: 0.15 }}>
            <div className="glass-iridescent" style={{ padding: "2rem" }}>
              <AnimatePresence mode="wait">
                {state === "success" ? (
                  <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "3rem 1rem", textAlign: "center" }}>
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.1 }}>
                      <div style={{ width: "56px", height: "56px", borderRadius: "50%", background: "linear-gradient(135deg,#30d158,#34c759)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem", boxShadow: "0 4px 16px rgba(48,209,88,0.30)" }}>
                        <CheckCircle size={26} color="#fff" />
                      </div>
                    </motion.div>
                    <h3 style={{ fontSize: "1.125rem", fontWeight: 600, color: "#1d1d1f", marginBottom: "0.5rem" }}>Message sent!</h3>
                    <p style={{ fontSize: "0.9375rem", color: "#6e6e73" }}>Thanks for reaching out. I&apos;ll get back to you soon.</p>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={handleSubmit(onSubmit)} initial={{ opacity: 1 }} exit={{ opacity: 0 }} noValidate style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {state === "error" && (
                      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 1rem", borderRadius: "10px", background: "rgba(255,59,48,0.07)", border: "1px solid rgba(255,59,48,0.15)", fontSize: "0.875rem", color: "#ff3b30" }}>
                        <AlertCircle size={14} /> Something went wrong. Please try again.
                      </motion.div>
                    )}

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                      <div>
                        <label htmlFor="name" style={{ display: "block", fontSize: "0.8125rem", color: "#6e6e73", marginBottom: "0.375rem", fontWeight: 500 }}>Name</label>
                        <input id="name" type="text" placeholder="Your name" {...register("name")} style={{ ...inputBase, borderColor: errors.name ? "rgba(255,59,48,0.4)" : "rgba(255,255,255,0.80)" }} onFocus={e => { e.target.style.borderColor = "#0071e3"; e.target.style.boxShadow = "0 0 0 3px rgba(0,113,227,0.12), inset 0 1px 0 rgba(255,255,255,0.9)"; }} onBlur={e => { e.target.style.borderColor = errors.name ? "rgba(255,59,48,0.4)" : "rgba(255,255,255,0.80)"; e.target.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.9), 0 1px 4px rgba(0,0,0,0.04)"; }} />
                        {errors.name && <p style={{ fontSize: "0.75rem", color: "#ff3b30", marginTop: "0.25rem" }}>{errors.name.message}</p>}
                      </div>
                      <div>
                        <label htmlFor="email" style={{ display: "block", fontSize: "0.8125rem", color: "#6e6e73", marginBottom: "0.375rem", fontWeight: 500 }}>Email</label>
                        <input id="email" type="email" placeholder="you@email.com" {...register("email")} style={{ ...inputBase, borderColor: errors.email ? "rgba(255,59,48,0.4)" : "rgba(255,255,255,0.80)" }} onFocus={e => { e.target.style.borderColor = "#0071e3"; e.target.style.boxShadow = "0 0 0 3px rgba(0,113,227,0.12), inset 0 1px 0 rgba(255,255,255,0.9)"; }} onBlur={e => { e.target.style.borderColor = errors.email ? "rgba(255,59,48,0.4)" : "rgba(255,255,255,0.80)"; e.target.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.9), 0 1px 4px rgba(0,0,0,0.04)"; }} />
                        {errors.email && <p style={{ fontSize: "0.75rem", color: "#ff3b30", marginTop: "0.25rem" }}>{errors.email.message}</p>}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" style={{ display: "block", fontSize: "0.8125rem", color: "#6e6e73", marginBottom: "0.375rem", fontWeight: 500 }}>Subject</label>
                      <input id="subject" type="text" placeholder="What's on your mind?" {...register("subject")} style={{ ...inputBase, borderColor: errors.subject ? "rgba(255,59,48,0.4)" : "rgba(255,255,255,0.80)" }} onFocus={e => { e.target.style.borderColor = "#0071e3"; e.target.style.boxShadow = "0 0 0 3px rgba(0,113,227,0.12), inset 0 1px 0 rgba(255,255,255,0.9)"; }} onBlur={e => { e.target.style.borderColor = errors.subject ? "rgba(255,59,48,0.4)" : "rgba(255,255,255,0.80)"; e.target.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.9), 0 1px 4px rgba(0,0,0,0.04)"; }} />
                      {errors.subject && <p style={{ fontSize: "0.75rem", color: "#ff3b30", marginTop: "0.25rem" }}>{errors.subject.message}</p>}
                    </div>

                    <div>
                      <label htmlFor="message" style={{ display: "block", fontSize: "0.8125rem", color: "#6e6e73", marginBottom: "0.375rem", fontWeight: 500 }}>Message</label>
                      <textarea id="message" rows={5} placeholder="Tell me about your project or opportunity..." {...register("message")} style={{ ...inputBase, resize: "none", borderColor: errors.message ? "rgba(255,59,48,0.4)" : "rgba(255,255,255,0.80)" }} onFocus={e => { e.target.style.borderColor = "#0071e3"; e.target.style.boxShadow = "0 0 0 3px rgba(0,113,227,0.12), inset 0 1px 0 rgba(255,255,255,0.9)"; }} onBlur={e => { e.target.style.borderColor = errors.message ? "rgba(255,59,48,0.4)" : "rgba(255,255,255,0.80)"; e.target.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.9), 0 1px 4px rgba(0,0,0,0.04)"; }} />
                      {errors.message && <p style={{ fontSize: "0.75rem", color: "#ff3b30", marginTop: "0.25rem" }}>{errors.message.message}</p>}
                    </div>

                    <motion.button type="submit" disabled={state === "loading"} className="btn-primary" style={{ justifyContent: "center", opacity: state === "loading" ? 0.7 : 1 }} whileHover={state !== "loading" ? { scale: 1.01 } : {}} whileTap={state !== "loading" ? { scale: 0.99 } : {}}>
                      {state === "loading" ? (
                        <><div style={{ width: "15px", height: "15px", border: "2px solid rgba(255,255,255,0.4)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />Sending...</>
                      ) : (
                        <><Send size={15} />Send Message</>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </section>
  );
}
