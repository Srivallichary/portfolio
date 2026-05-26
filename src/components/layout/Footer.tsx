"use client";

import { motion } from "framer-motion";
import { Mail, Download } from "lucide-react";

/* ── Real social links with SVG brand icons ── */
const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/Srivallichary",
    gradient: "linear-gradient(135deg,#24292e,#57606a)",
    /* GitHub mark SVG */
    svg: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="white" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/>
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/srivalli-chary",
    gradient: "linear-gradient(135deg,#0077b5,#00a0dc)",
    svg: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="white" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:kammarisrivallichary@gmail.com",
    gradient: "linear-gradient(135deg,#ea4335,#fbbc04)",
    svg: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="white" aria-hidden="true">
        <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 010 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.910 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
      </svg>
    ),
  },
];

const NAV = [
  { label: "About",    href: "#about" },
  { label: "Skills",   href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Blog",     href: "#blog" },
  { label: "Contact",  href: "#contact" },
];

export default function Footer() {
  return (
    <footer style={{ background: "#f2f2f7", borderTop: "1px solid rgba(0,0,0,0.06)", padding: "3.5rem 0 2.5rem" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2.5rem", marginBottom: "3rem" }}>

          {/* Brand */}
          <div>
            <div style={{ fontSize: "1.25rem", fontWeight: 700, letterSpacing: "-0.02em", color: "#1d1d1f", marginBottom: "0.625rem" }}>
              Srivalli Kammari
            </div>
            <p style={{ fontSize: "0.875rem", color: "#6e6e73", lineHeight: 1.65, maxWidth: "240px", marginBottom: "1rem" }}>
              Full stack developer and AI enthusiast. BSc MAICs final year student.
              Open to full-time roles, freelance, and internships.
            </p>
            <a href="mailto:kammarisrivallichary@gmail.com" style={{ fontSize: "0.8125rem", color: "#0071e3", textDecoration: "none", fontWeight: 500 }}>
              kammarisrivallichary@gmail.com
            </a>
          </div>

          {/* Nav */}
          <div>
            <div className="label" style={{ marginBottom: "1rem" }}>Navigation</div>
            <nav style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              {NAV.map((l) => (
                <a key={l.href} href={l.href} style={{ fontSize: "0.9375rem", color: "#6e6e73", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => ((e.target as HTMLElement).style.color = "#1d1d1f")}
                  onMouseLeave={e => ((e.target as HTMLElement).style.color = "#6e6e73")}
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Hire me */}
          <div>
            <div className="label" style={{ marginBottom: "1rem" }}>Hire Me</div>
            <p style={{ fontSize: "0.875rem", color: "#6e6e73", lineHeight: 1.65, marginBottom: "1.125rem" }}>
              Available for full-time positions, freelance contracts, and internship opportunities.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              {/* Opens Gmail compose — correct mailto */}
              <a href="mailto:kammarisrivallichary@gmail.com" className="btn-primary" style={{ fontSize: "0.875rem", justifyContent: "center" }}>
                <Mail size={14} /> Email Me
              </a>
              <a href="/resume.pdf" download="Srivalli_Resume.pdf" className="btn-secondary" style={{ fontSize: "0.875rem", justifyContent: "center", display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                <Download size={14} /> Download CV
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "2rem", borderTop: "1px solid rgba(0,0,0,0.06)", flexWrap: "wrap", gap: "1rem" }}>
          <p style={{ fontSize: "0.8125rem", color: "#aeaeb2" }}>
            © {new Date().getFullYear()} Srivalli Kammari. All rights reserved.
          </p>

          {/* Social icons with brand gradients */}
          <div style={{ display: "flex", gap: "0.5rem" }}>
            {SOCIALS.map(({ label, href, gradient, svg }) => (
              <motion.a
                key={label}
                href={href}
                target={label === "Email" ? "_self" : "_blank"}
                rel={label === "Email" ? undefined : "noopener noreferrer"}
                aria-label={label}
                whileHover={{ scale: 1.1, y: -1 }}
                whileTap={{ scale: 0.95 }}
                style={{ width: "34px", height: "34px", borderRadius: "10px", background: gradient, display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", boxShadow: "0 2px 8px rgba(0,0,0,0.12)" }}
              >
                {svg}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
