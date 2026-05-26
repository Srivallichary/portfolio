"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { LayoutDashboard, FolderOpen, BookOpen, Plus, Edit, Trash2, Eye, LogOut, Lock } from "lucide-react";

type Tab = "overview" | "projects" | "blog";

const PROJECTS = [
  { id: 1, title: "Neural Canvas", category: "AI", featured: true },
  { id: 2, title: "Cosmos Explorer", category: "Web", featured: true },
  { id: 3, title: "Archaeo Archive", category: "Research", featured: false },
];

const POSTS = [
  { id: 1, title: "Can Machines Dream?", category: "Philosophy", published: true },
  { id: 2, title: "Ancient Algorithms", category: "Archaeology", published: true },
  { id: 3, title: "Dark Matter and Design", category: "Astronomy", published: false },
];

const inputStyle = {
  width: "100%",
  padding: "0.625rem 0.875rem",
  borderRadius: "10px",
  background: "rgba(0,0,0,0.03)",
  border: "1px solid rgba(0,0,0,0.09)",
  fontSize: "0.9375rem",
  color: "#1d1d1f",
  outline: "none",
  fontFamily: "inherit",
};

export default function AdminDashboard() {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [tab, setTab] = useState<Tab>("overview");

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    if (pw === "admin123") { setAuthed(true); setErr(""); }
    else setErr("Invalid password");
  };

  if (!authed) {
    return (
      <div style={{ minHeight: "100vh", background: "#f5f5f7", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          style={{ background: "rgba(255,255,255,0.9)", backdropFilter: "saturate(180%) blur(20px)", border: "1px solid rgba(0,0,0,0.07)", borderRadius: "22px", boxShadow: "0 12px 40px rgba(0,0,0,0.1)", padding: "2.5rem", width: "100%", maxWidth: "360px" }}
        >
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <div style={{ width: "48px", height: "48px", borderRadius: "14px", background: "rgba(0,113,227,0.08)", border: "1px solid rgba(0,113,227,0.15)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem" }}>
              <Lock size={20} color="#0071e3" />
            </div>
            <h1 style={{ fontSize: "1.25rem", fontWeight: 600, color: "#1d1d1f" }}>Admin</h1>
            <p style={{ fontSize: "0.875rem", color: "#aeaeb2", marginTop: "0.25rem" }}>Portfolio management</p>
          </div>
          <form onSubmit={login} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div>
              <label htmlFor="pw" style={{ display: "block", fontSize: "0.8125rem", color: "#6e6e73", marginBottom: "0.375rem", fontWeight: 500 }}>Password</label>
              <input id="pw" type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Enter password" style={inputStyle} autoComplete="current-password" />
              {err && <p style={{ fontSize: "0.75rem", color: "#ff3b30", marginTop: "0.25rem" }}>{err}</p>}
            </div>
            <button type="submit" className="btn-primary" style={{ justifyContent: "center" }}>
              <Lock size={14} /> Sign In
            </button>
          </form>
          <p style={{ fontSize: "0.75rem", color: "#aeaeb2", textAlign: "center", marginTop: "1.25rem" }}>Demo: admin123</p>
        </motion.div>
      </div>
    );
  }

  const TABS: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "projects", label: "Projects", icon: FolderOpen },
    { id: "blog", label: "Blog", icon: BookOpen },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#f5f5f7", paddingTop: "5rem" }}>
      <div className="container" style={{ paddingTop: "2rem", paddingBottom: "4rem" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
          <div>
            <h1 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#1d1d1f", letterSpacing: "-0.02em" }}>Dashboard</h1>
            <p style={{ fontSize: "0.875rem", color: "#aeaeb2", marginTop: "0.2rem" }}>Manage your portfolio content</p>
          </div>
          <button onClick={() => setAuthed(false)} className="btn-secondary" style={{ fontSize: "0.875rem" }}>
            <LogOut size={14} /> Sign Out
          </button>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "2rem" }} role="tablist">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setTab(id)} role="tab" aria-selected={tab === id}
              style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1rem", borderRadius: "12px", fontSize: "0.875rem", fontWeight: 500, border: "1px solid", borderColor: tab === id ? "rgba(0,113,227,0.25)" : "rgba(0,0,0,0.08)", background: tab === id ? "rgba(0,113,227,0.07)" : "rgba(255,255,255,0.7)", color: tab === id ? "#0071e3" : "#6e6e73", cursor: "pointer", transition: "all 0.2s" }}
            >
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>

        {/* Overview */}
        {tab === "overview" && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
              {[
                { label: "Projects", value: PROJECTS.length, color: "#0071e3" },
                { label: "Blog Posts", value: POSTS.length, color: "#5e5ce6" },
                { label: "Published", value: POSTS.filter((p) => p.published).length, color: "#30d158" },
              ].map((s) => (
                <div key={s.label} className="glass-card" style={{ padding: "1.5rem" }}>
                  <div style={{ fontSize: "2rem", fontWeight: 700, color: s.color, letterSpacing: "-0.03em" }}>{s.value}</div>
                  <div style={{ fontSize: "0.875rem", color: "#6e6e73", marginTop: "0.25rem" }}>{s.label}</div>
                </div>
              ))}
            </div>
            <div className="glass-card" style={{ padding: "1.5rem" }}>
              <div style={{ fontSize: "0.875rem", fontWeight: 600, color: "#1d1d1f", marginBottom: "1rem" }}>Quick Actions</div>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <button onClick={() => setTab("projects")} className="btn-secondary" style={{ fontSize: "0.875rem" }}><Plus size={13} /> New Project</button>
                <button onClick={() => setTab("blog")} className="btn-secondary" style={{ fontSize: "0.875rem" }}><Plus size={13} /> New Post</button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Projects */}
        {tab === "projects" && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 600, color: "#1d1d1f" }}>Projects</h2>
              <button className="btn-primary" style={{ fontSize: "0.875rem" }}><Plus size={13} /> Add Project</button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {PROJECTS.map((p) => (
                <div key={p.id} className="glass-card" style={{ padding: "1.125rem 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontSize: "0.9375rem", fontWeight: 500, color: "#1d1d1f" }}>{p.title}</div>
                    <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.25rem" }}>
                      <span className="tag" style={{ fontSize: "0.6875rem" }}>{p.category}</span>
                      {p.featured && <span className="tag tag-blue" style={{ fontSize: "0.6875rem" }}>Featured</span>}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "0.375rem" }}>
                    {[Eye, Edit, Trash2].map((Icon, i) => (
                      <button key={i} style={{ width: "32px", height: "32px", borderRadius: "8px", background: "rgba(0,0,0,0.04)", border: "1px solid rgba(0,0,0,0.07)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#6e6e73" }} aria-label={["View", "Edit", "Delete"][i]}>
                        <Icon size={13} />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Blog */}
        {tab === "blog" && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 600, color: "#1d1d1f" }}>Blog Posts</h2>
              <button className="btn-primary" style={{ fontSize: "0.875rem" }}><Plus size={13} /> New Post</button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {POSTS.map((p) => (
                <div key={p.id} className="glass-card" style={{ padding: "1.125rem 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontSize: "0.9375rem", fontWeight: 500, color: "#1d1d1f" }}>{p.title}</div>
                    <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.25rem" }}>
                      <span className="tag" style={{ fontSize: "0.6875rem" }}>{p.category}</span>
                      <span className="tag" style={{ fontSize: "0.6875rem", background: p.published ? "rgba(48,209,88,0.1)" : "rgba(0,0,0,0.04)", borderColor: p.published ? "rgba(48,209,88,0.2)" : "rgba(0,0,0,0.07)", color: p.published ? "#30d158" : "#aeaeb2" }}>
                        {p.published ? "Published" : "Draft"}
                      </span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "0.375rem" }}>
                    {[Eye, Edit, Trash2].map((Icon, i) => (
                      <button key={i} style={{ width: "32px", height: "32px", borderRadius: "8px", background: "rgba(0,0,0,0.04)", border: "1px solid rgba(0,0,0,0.07)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#6e6e73" }} aria-label={["View", "Edit", "Delete"][i]}>
                        <Icon size={13} />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}


