"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setOpen(false);
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 1.2 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: scrolled ? "0" : "0",
        }}
      >
        <div
          style={{
            margin: scrolled ? "12px 24px" : "0",
            borderRadius: scrolled ? "18px" : "0",
            background: scrolled
              ? "rgba(255,255,255,0.82)"
              : "rgba(245,245,247,0.0)",
            backdropFilter: scrolled ? "saturate(200%) blur(28px)" : "none",
            WebkitBackdropFilter: scrolled ? "saturate(200%) blur(28px)" : "none",
            border: scrolled ? "1px solid rgba(255,255,255,0.75)" : "none",
            boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.07), inset 0 1px 0 rgba(255,255,255,0.9)" : "none",
            transition: "all 0.4s cubic-bezier(0.4,0,0.2,1)",
            padding: "0 1.5rem",
          }}
        >
          <div
            style={{
              maxWidth: "1120px",
              margin: "0 auto",
              height: "52px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {/* Logo */}
            <Link
              href="/"
              style={{
                fontSize: "1.0625rem",
                fontWeight: 600,
                letterSpacing: "-0.02em",
                color: "#1d1d1f",
                textDecoration: "none",
              }}
            >
              Srivalli
            </Link>

            {/* Desktop nav */}
            <nav
              className="hidden md:flex items-center gap-1"
              aria-label="Main navigation"
            >
              {links.map((l) => (
                <button
                  key={l.href}
                  onClick={() => scrollTo(l.href)}
                  style={{
                    padding: "0.375rem 0.875rem",
                    borderRadius: "980px",
                    fontSize: "0.875rem",
                    fontWeight: 500,
                    color: "#1d1d1f",
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    transition: "background 0.2s",
                    opacity: 0.75,
                  }}
                  onMouseEnter={(e) =>
                    ((e.target as HTMLElement).style.background =
                      "rgba(0,0,0,0.05)")
                  }
                  onMouseLeave={(e) =>
                    ((e.target as HTMLElement).style.background = "transparent")
                  }
                >
                  {l.label}
                </button>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden md:block">
              <button
                onClick={() => scrollTo("#contact")}
                className="btn-primary"
                style={{ fontSize: "0.875rem", padding: "0.5rem 1.125rem" }}
              >
                Let&apos;s Talk
              </button>
            </div>

            {/* Mobile toggle */}
            <button
              className="md:hidden"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                background: "rgba(0,0,0,0.05)",
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#1d1d1f",
              }}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 99,
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(0,0,0,0.2)",
                backdropFilter: "blur(4px)",
              }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              style={{
                position: "absolute",
                top: "76px",
                left: "16px",
                right: "16px",
                background: "rgba(255,255,255,0.95)",
                backdropFilter: "saturate(180%) blur(24px)",
                WebkitBackdropFilter: "saturate(180%) blur(24px)",
                borderRadius: "18px",
                border: "1px solid rgba(0,0,0,0.07)",
                boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
                padding: "1rem",
              }}
            >
              {links.map((l, i) => (
                <motion.button
                  key={l.href}
                  onClick={() => scrollTo(l.href)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  style={{
                    display: "block",
                    width: "100%",
                    textAlign: "left",
                    padding: "0.75rem 1rem",
                    borderRadius: "12px",
                    fontSize: "1rem",
                    fontWeight: 500,
                    color: "#1d1d1f",
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.background =
                      "rgba(0,0,0,0.04)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.background =
                      "transparent")
                  }
                >
                  {l.label}
                </motion.button>
              ))}
              <div style={{ padding: "0.5rem 0.5rem 0.25rem" }}>
                <button
                  onClick={() => scrollTo("#contact")}
                  className="btn-primary"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  Let&apos;s Talk
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}


