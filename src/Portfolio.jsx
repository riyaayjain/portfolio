import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

function Btn({ children, onClick, variant = "solid", href, download }) {
  const base = {
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    gap: 8, padding: "10px 24px", borderRadius: 12, fontWeight: 500,
    fontSize: 14, cursor: "pointer", transition: "all 0.2s", textDecoration: "none",
    border: variant === "solid" ? "none" : "1px solid rgba(255,255,255,0.3)",
    background: variant === "solid" ? "#3b82f6" : "transparent",
    color: "#fff",
  };
  if (href) return <a href={href} download={download} style={base}>{children}</a>;
  return <button onClick={onClick} style={base}>{children}</button>;
}

function Card({ children, style = {} }) {
  return (
    <div style={{
      background: "rgba(255,255,255,0.05)", 
      border: "1px solid rgba(255,255,255,0.1)",
      backdropFilter: "blur(12px)", 
      borderRadius: 16, 
      ...style
    }}>
      {children}
    </div>
  );
}

function ExpCard({ exp, accent }) {
  return (
    <div style={{ 
      background: "rgba(255,255,255,0.04)", 
      border: "1px solid rgba(255,255,255,0.09)", 
      borderRadius: 14, 
      padding: "16px 20px" 
    }}>
      <span style={{ 
        fontSize: 11, padding: "3px 10px", borderRadius: 20, 
        background: accent + "22", color: accent, 
        border: "1px solid " + accent + "44", 
        display: "inline-block", marginBottom: 8 
      }}>{exp.type}</span>
      <h3 style={{ fontSize: 15, fontWeight: 600, color: "#fff", marginBottom: 4 }}>{exp.role}</h3>
      <p style={{ fontSize: 13, color: accent, marginBottom: 2 }}>{exp.company}</p>
      <p style={{ fontSize: 11, color: "#6b7280", marginBottom: 10 }}>{exp.duration}</p>
      <p style={{ fontSize: 13, color: "#9ca3af", lineHeight: 1.65 }}>{exp.desc}</p>
    </div>
  );
}

function useWindowWidth() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const h = () => setW(window.innerWidth);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return w;
}

export default function Portfolio() {
  const glowRef = useRef(null);
  const canvasRef = useRef(null);
  const [imgError, setImgError] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const width = useWindowWidth();
  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;

  const horizontalPadding = isMobile ? "16px" : isTablet ? "40px" : "80px";
  const projCols = isMobile ? "1fr" : isTablet ? "repeat(2,1fr)" : "repeat(3,1fr)";

  const scrollToSection = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({ 
      top: el.getBoundingClientRect().top + window.pageYOffset - 70, 
      behavior: "smooth" 
    });
  };

  useEffect(() => {
    const move = (e) => {
      if (!glowRef.current) return;
      glowRef.current.style.left = e.clientX + "px";
      glowRef.current.style.top = e.clientY + "px";
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
    }));

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.dx; 
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.5)";
        ctx.fill();
      });
      raf = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const projects = [
    { 
      title: "Autofill Bot", 
      tags: ["Puppeteer", "Javascript"], 
      desc: "Engineered browser automation reducing application time from 5–10 min to under 30 seconds (~90% efficiency gain). Implemented multi-profile cover letter generation and intelligent filtering to skip already-applied and irrelevant postings.", 
      color: "linear-gradient(135deg,#2563eb,#06b6d4)",
      image: "/projects/autofil.png",
      github: "https://github.com/riyaayjain/internship-autofill-bot.git"
    },
    { 
      title: "AI Financial Tool", 
      tags: ["Open AI", "Python", "React"], 
      desc: "Built AI-powered platform delivering 4+ core modules — personalized learning, chatbot assistance, and progress tracking for end-to-end user experience. Designed gamified budget analysis system handling multiple user inputs (income, goals) with 10+ interactive features: quizzes, challenges, and leaderboards.", 
      color: "linear-gradient(135deg,#7c3aed,#3b82f6)",
      image: "/projects/finlit.jpeg",
      github: "https://github.com/Amita-0707/FinLit.git"
    },
    { 
      title: "Covid Vaccination System", 
      tags: ["Java", "OOP"], 
      desc: "Developed a console-based application to manage COVID vaccination records with user registration, secure admin login, and vaccination status updates (Dose 1 & Dose 2). Implemented core OOP concepts, exception handling, and record management using arrays for efficient data operations.", 
      color: "linear-gradient(135deg,#059669,#0d9488)",
      image: "/projects/covid.png",
      github: "https://github.com/riyaayjain"
    },
    { 
      title: "Real Estate Property Listing Website", 
      tags: ["ReactRouter", "Vite"], 
      desc: "Built a responsive real estate platform with 20+ listings and multi-page navigation using React Router v6. Developed reusable components and a property upload feature using React state for dynamic updates. Integrated WhatsApp (wa.me) for direct broker inquiries, improving user interaction. Designed a mobile-first UI with Tailwind CSS for fast and consistent styling.", 
      color: "linear-gradient(135deg,#db2777,#f43f5e)",
      image: "/projects/land.png",
      github: "https://github.com/Amita-0707/real-estate.git"
    },
    { 
      title: "AI Test Case Generator", 
      tags: ["LangChain", "Nodejs"], 
      desc: "Built using Node.js, Express, LangChain, and LLaMA 3, generating unit tests for JS/TS (Jest), Python (PyTest), and Java (JUnit). Designed a scalable pipeline handling 100+ files/project with chunk-based processing and smart filtering, improving efficiency by ~60% and reducing manual testing effort by ~75%.", 
      color: "linear-gradient(135deg,#db2777,#f43f5e)",
      image: "/projects/image.png",
      github: "https://github.com/riyaayjain/ai-testcase-generator.git"
    },
  ];

  const experiences = [
    { role: "Tech Intern", company: "McLaren Strategic Solutions", type: "Remote", duration: "Dec 2025 - Present", desc: "Developed a Recruitment Analytics Dashboard using Zoho Recruit & Excel, tracking 100+ requisitions and 7K+ candidate pipeline to deliver real-time hiring insights to leadership. Built multi-axis and trend reports (requirements vs hires, recruiter tasks vs closures), improving recruiter productivity visibility and achieving ~20–30% faster gap identification." },
    { role: "Software Development Intern", company: "Esther Analytical Data Systems", type: "Remote", duration: "Feb 2025 - Jul 2025", desc: "Designed responsive React-based UIs for a US-based client with a 5+ member team, improving usability and turnaround time. • Worked with SDLC, SQL, and Power BI on 1K+ record datasets to build interactive dashboards and generate data-driven business insights" },
    { role: "Web Development Intern", company: "Suhrud Consultants", type: "Remote", duration: "Jan 2025 - Apr 2025", desc: "Executed full SDLC for a 3-month web project using React, HTML, CSS, JavaScript, and Git; delivered a clientapproved responsive web application." },
    { role: "UI Developer", company: "Microspectra Software Technologies", type: "On-site", duration: "Jul 2022 - Aug 2022", desc: "Built a responsive website using HTML, CSS, Bootstrap, and JavaScript with optimized performance and user-friendly design." },
  ];

  const skills = {
    Frontend: [
      { name: "React.js", level: 85 },
      { name: "JavaScript", level: 80 },
      { name: "HTML / CSS", level: 90 }
    ],
    "Backend & Data": [
      { name: "Java", level: 75 },
      { name: "Python", level: 70 },
      { name: "SQL", level: 80 }
    ],
  };

  const tools = ["Power BI", "Streamlit", "Git", "Figma", "Video Editing", "Tailwind CSS"];
  const navLinks = [
    { id: "home", label: "Home" },
    { id: "work", label: "Projects" },
    { id: "internships", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" }
  ];

  const secTitle = (sub, title) => (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
      <p style={{ textAlign: "center", color: "#9ca3af", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", marginBottom: 6 }}>{sub}</p>
      <h2 style={{ textAlign: "center", fontSize: isMobile ? 26 : 34, fontWeight: 700, marginBottom: 32 }}>{title}</h2>
    </motion.div>
  );

  return (
    <div style={{ 
      background: "linear-gradient(135deg,#0a0a1a 0%,#0d0d2b 50%,#0a0f1e 100%)", 
      color: "#fff", 
      minHeight: "100vh", 
      fontFamily: "system-ui,sans-serif", 
      overflowX: "hidden" 
    }}>
      <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }} />
      <div ref={glowRef} style={{ 
        position: "fixed", width: 200, height: 200, borderRadius: "50%", 
        background: "radial-gradient(circle,rgba(99,102,241,0.18) 0%,transparent 70%)", 
        transform: "translate(-50%,-50%)", pointerEvents: "none", zIndex: 0 
      }} />

      {/* NAV */}
      <motion.nav 
        initial={{ y: -50, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ duration: 0.5 }}
        style={{ 
          position: "sticky", top: 0, zIndex: 50, 
          display: "flex", justifyContent: "space-between", alignItems: "center", 
          padding: `14px ${horizontalPadding}`, 
          borderBottom: "1px solid rgba(255,255,255,0.08)", 
          backdropFilter: "blur(20px)", 
          background: "rgba(0,0,0,0.4)" 
        }}
      >
        <span style={{ fontSize: 18, fontWeight: 700, background: "linear-gradient(90deg,#60a5fa,#a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Riya.dev
        </span>

        {isMobile ? (
          <button onClick={() => setMenuOpen(v => !v)} style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", fontSize: 22 }}>
            {menuOpen ? "x" : "="}
          </button>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
            {navLinks.map(({ id, label }) => (
              <button 
                key={id} 
                onClick={() => scrollToSection(id)} 
                style={{ background: "none", border: "none", color: "#9ca3af", cursor: "pointer", fontSize: 14 }}
                onMouseEnter={e => e.target.style.color = "#fff"} 
                onMouseLeave={e => e.target.style.color = "#9ca3af"}
              >
                {label}
              </button>
            ))}
            <Btn onClick={() => scrollToSection("contact")}>Hire Me</Btn>
          </div>
        )}
      </motion.nav>

      {isMobile && menuOpen && (
        <div style={{ 
          position: "sticky", top: 57, zIndex: 49, 
          background: "rgba(5,5,20,0.98)", 
          borderBottom: "1px solid rgba(255,255,255,0.08)", 
          display: "flex", flexDirection: "column", alignItems: "center", gap: 18, padding: "24px 0" 
        }}>
          {navLinks.map(({ id, label }) => (
            <button key={id} onClick={() => scrollToSection(id)} style={{ background: "none", border: "none", color: "#d1d5db", cursor: "pointer", fontSize: 15 }}>
              {label}
            </button>
          ))}
        </div>
      )}

      {/* HERO SECTION */}
      <section id="home" style={{ 
        position: "relative", zIndex: 10, 
        padding: `90px ${horizontalPadding} 110px`, 
        maxWidth: 1100, 
        margin: "0 auto",
        display: "grid", 
        gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", 
        gap: isMobile ? 32 : 48, 
        alignItems: "center" 
      }}>
        <motion.div variants={stagger} initial="hidden" animate="visible" style={{ display: "flex", flexDirection: "column" }}>
          <motion.p variants={fadeUp} style={{ color: "#9ca3af", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", marginBottom: 8 }}>Hello, I'm</motion.p>
          <motion.h1 variants={fadeUp} style={{ fontSize: isMobile ? 38 : 54, fontWeight: 800, margin: "0 0 12px", background: "linear-gradient(90deg,#60a5fa,#a78bfa,#f472b6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", lineHeight: 1.15 }}>Riya Jain</motion.h1>
          <motion.h2 variants={fadeUp} style={{ fontSize: isMobile ? 14 : 17, color: "#d1d5db", margin: "0 0 14px", fontWeight: 400 }}>Frontend Developer - AI Builder - Creative Editor</motion.h2>
          <motion.p variants={fadeUp} style={{ color: "#9ca3af", lineHeight: 1.7, margin: "0 0 14px", fontSize: 14 }}>I build intelligent, scalable, and visually engaging digital experiences from automation tools to AI-powered platforms.</motion.p>
          <motion.p variants={fadeUp} animate={{ opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 2.5 }} style={{ color: "#60a5fa", fontSize: 13, margin: "0 0 24px" }}>Open to Internships 🎓 · Freelance 💼 · Remote Roles 🌐</motion.p>
          
          <motion.div variants={fadeUp} style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Btn onClick={() => scrollToSection("contact")}>Hire Me</Btn>
            <Btn onClick={() => scrollToSection("work")} variant="outline">View Projects</Btn>
            <Btn href="/resume.pdf" download variant="outline">Resume</Btn>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: isMobile ? 0 : 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3.5 }} style={{ position: "relative" }}>
            {imgError ? (
              <div style={{ width: 150, height: 150, borderRadius: "50%", border: "4px solid #3b82f6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, fontWeight: 700, background: "linear-gradient(135deg,#2563eb,#7c3aed)", color: "#fff" }}>RJ</div>
            ) : (
              <img src="/profile.jpeg" alt="Riya Jain" onError={() => setImgError(true)} style={{ width: 150, height: 150, borderRadius: "50%", border: "4px solid #3b82f6", objectFit: "cover", boxShadow: "0 0 40px rgba(59,130,246,0.35)" }} />
            )}
            <span style={{ position: "absolute", bottom: 8, right: 8, width: 13, height: 13, background: "#4ade80", borderRadius: "50%", border: "2px solid #0a0a1a" }} />
          </motion.div>

          <Card style={{ width: "100%", padding: "20px 24px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, textAlign: "center" }}>
              {[{ val: "3+", label: "Projects", color: "#60a5fa" }, { val: "4", label: "Internships", color: "#a78bfa" }, { val: "9.06", label: "CGPA", color: "#f472b6" }, { val: "5+", label: "Certifications", color: "#4ade80" }].map(({ val, label, color }) => (
                <div key={label}>
                  <p style={{ fontSize: 26, fontWeight: 700, color, margin: 0 }}>{val}</p>
                  <p style={{ fontSize: 11, color: "#9ca3af", marginTop: 4 }}>{label}</p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </section>

      {/* PROJECTS SECTION - Updated with Images and GitHub Only */}
      <section id="work" style={{ position: "relative", zIndex: 10, padding: `80px ${horizontalPadding}`, maxWidth: 1100, margin: "0 auto" }}>
        {secTitle("What I've built", "Projects")}
        <div style={{ display: "grid", gridTemplateColumns: projCols, gap: 20 }}>
          {projects.map((proj, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ duration: 0.5, delay: i * 0.07 }} 
              whileHover={{ y: -8 }}
            >
              <Card style={{ overflow: "hidden", display: "flex", flexDirection: "column", height: "100%" }}>
                
                {/* Project Image */}
                <div style={{ height: 180, overflow: "hidden", position: "relative" }}>
                  <img 
                    src={proj.image} 
                    alt={proj.title}
                    onError={(e) => { e.target.style.display = 'none'; }}
                    style={{ 
                      width: "100%", 
                      height: "100%", 
                      objectFit: "cover",
                      transition: "transform 0.4s ease"
                    }}
                  />
                  <div style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.35))"
                  }} />
                </div>

                {/* Gradient Bar */}
                <div style={{ height: 6, background: proj.color }} />

                <div style={{ padding: "20px 16px", flex: 1, display: "flex", flexDirection: "column" }}>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
                    {proj.tags.map(t => (
                      <span key={t} style={{ 
                        fontSize: 11, 
                        background: "rgba(0,0,0,0.4)", 
                        color: "#fff", 
                        padding: "2px 9px", 
                        borderRadius: 20 
                      }}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <h3 style={{ fontSize: 16, fontWeight: 600, margin: "0 0 8px" }}>{proj.title}</h3>
                  <p style={{ fontSize: 13, color: "#9ca3af", lineHeight: 1.6, flex: 1 }}>{proj.desc}</p>

                  <div style={{ marginTop: "auto", paddingTop: 12 }}>
                    <a 
                      href={proj.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      style={{ 
                        display: "inline-flex", 
                        alignItems: "center", 
                        gap: 8, 
                        color: "#60a5fa", 
                        textDecoration: "none",
                        fontSize: 14,
                        fontWeight: 500
                      }}
                    >
                      View on GitHub →
                    </a>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="internships" style={{ position: "relative", zIndex: 10, padding: `80px ${horizontalPadding}` }}>
        {secTitle("Where I've worked", "Experience")}
        <div style={{ position: "relative", maxWidth: 860, margin: "0 auto" }}>
          {!isMobile && (
            <div style={{ 
              position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, 
              background: "linear-gradient(to bottom,rgba(99,102,241,0.5),transparent)", 
              transform: "translateX(-50%)" 
            }} />
          )}
          {experiences.map((exp, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: isLeft ? -30 : 30 }} 
                whileInView={{ opacity: 1, x: 0 }} 
                viewport={{ once: true }} 
                transition={{ duration: 0.6, delay: i * 0.1 }}
                style={{ position: "relative", marginBottom: 24, display: isMobile ? "block" : "flex", alignItems: "center" }}
              >
                {!isMobile ? (
                  <>
                    <div style={{ width: "50%", paddingRight: 36 }}>{isLeft && <ExpCard exp={exp} accent="#60a5fa" />}</div>
                    <div style={{ 
                      position: "absolute", left: "50%", transform: "translateX(-50%)", 
                      width: 13, height: 13, background: "#6366f1", borderRadius: "50%", 
                      border: "3px solid #0a0a1a", zIndex: 10, 
                      boxShadow: "0 0 10px rgba(99,102,241,0.6)" 
                    }} />
                    <div style={{ width: "50%", paddingLeft: 36 }}>{!isLeft && <ExpCard exp={exp} accent="#a78bfa" />}</div>
                  </>
                ) : (
                  <ExpCard exp={exp} accent="#60a5fa" />
                )}
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" style={{ position: "relative", zIndex: 10, padding: `80px ${horizontalPadding}`, maxWidth: 1100, margin: "0 auto" }}>
        {secTitle("What I work with", "Skills")}
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3,1fr)", gap: 18 }}>
          {Object.entries(skills).map(([category, list], ci) => (
            <motion.div key={category} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: ci * 0.1 }}>
              <Card style={{ padding: 22, height: "100%" }}>
                <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 18, color: ci === 0 ? "#60a5fa" : "#a78bfa" }}>{category}</h3>
                {list.map((skill) => (
                  <div key={skill.name} style={{ marginBottom: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 5 }}>
                      <span style={{ color: "#e5e7eb" }}>{skill.name}</span>
                      <span style={{ color: "#6b7280" }}>{skill.level}%</span>
                    </div>
                    <div style={{ width: "100%", height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 99, overflow: "hidden" }}>
                      <motion.div 
                        initial={{ width: 0 }} 
                        whileInView={{ width: skill.level + "%" }} 
                        viewport={{ once: true }} 
                        transition={{ duration: 1, ease: "easeOut" }}
                        style={{ height: "100%", borderRadius: 99, background: ci === 0 ? "linear-gradient(90deg,#3b82f6,#06b6d4)" : "linear-gradient(90deg,#7c3aed,#f472b6)" }} 
                      />
                    </div>
                  </div>
                ))}
              </Card>
            </motion.div>
          ))}

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>
            <Card style={{ padding: 22, height: "100%" }}>
              <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 18, color: "#f472b6" }}>Tools & Others</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {tools.map(tool => (
                  <motion.span 
                    key={tool} 
                    whileHover={{ scale: 1.07 }} 
                    style={{ 
                      fontSize: 12, padding: "6px 12px", borderRadius: 8, 
                      border: "1px solid rgba(255,255,255,0.1)", 
                      background: "rgba(255,255,255,0.04)", 
                      color: "#d1d5db", cursor: "default" 
                    }}
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
              <div style={{ marginTop: 20, padding: 12, borderRadius: 10, background: "rgba(74,222,128,0.08)", border: "1px solid rgba(74,222,128,0.2)", textAlign: "center" }}>
                <p style={{ color: "#4ade80", fontWeight: 600, fontSize: 18, margin: 0 }}>5+</p>
                <p style={{ color: "#9ca3af", fontSize: 12, marginTop: 4 }}>Certifications Earned</p>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" style={{ 
        position: "relative", zIndex: 10, 
        padding: `80px ${horizontalPadding}`, 
        maxWidth: 680, 
        margin: "0 auto", 
        textAlign: "center" 
      }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <p style={{ color: "#9ca3af", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", marginBottom: 6 }}>Get in touch</p>
          <h2 style={{ fontSize: isMobile ? 26 : 34, fontWeight: 700, marginBottom: 10 }}>Let's Work Together</h2>
          <p style={{ color: "#9ca3af", marginBottom: 28, lineHeight: 1.7, fontSize: 14 }}>Have an idea, project, or opportunity? Feel free to reach out.</p>

          <Card style={{ padding: 20, marginBottom: 24, textAlign: "left" }}>
            {[
              { icon: "E", label: "Email", value: "riyaayjain@gmail.com", href: "mailto:riyaayjain@gmail.com" },
              { icon: "P", label: "Phone", value: "+91 93565 48398", href: "tel:+919356548398" },
              { icon: "L", label: "LinkedIn", value: "linkedin.com/in/riyaayjain", href: "https://linkedin.com/in/riyaayjain" },
            ].map(({ icon, label, value, href }, idx, arr) => (
              <a 
                key={label} 
                href={href} 
                target={href.startsWith("http") ? "_blank" : undefined} 
                rel="noopener noreferrer"
                style={{ 
                  display: "flex", alignItems: "center", gap: 14, 
                  padding: "11px 0", 
                  borderBottom: idx < arr.length - 1 ? "1px solid rgba(255,255,255,0.07)" : "none", 
                  textDecoration: "none", color: "inherit" 
                }}
              >
                <span style={{ 
                  fontSize: 14, width: 32, height: 32, borderRadius: 8, 
                  background: "rgba(99,102,241,0.15)", 
                  display: "flex", alignItems: "center", justifyContent: "center", 
                  color: "#a78bfa", fontWeight: 700 
                }}>{icon}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 11, color: "#6b7280", margin: "0 0 2px" }}>{label}</p>
                  <p style={{ fontSize: 13, color: "#e5e7eb", margin: 0 }}>{value}</p>
                </div>
                <span style={{ color: "#6b7280", fontSize: 12 }}>-&gt;</span>
              </a>
            ))}
          </Card>

          <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
            <Btn href="mailto:riyaayjain@gmail.com">Email Me</Btn>
            <Btn href="/resume.pdf" download variant="outline">Download Resume</Btn>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer style={{ 
        position: "relative", zIndex: 10, textAlign: "center", 
        padding: "32px 20px", 
        borderTop: "1px solid rgba(255,255,255,0.07)", 
        color: "#6b7280", fontSize: 13 
      }}>
        Designed & built by <span style={{ color: "#d1d5db", fontWeight: 500 }}>Riya Jain</span> &middot; {new Date().getFullYear()}
      </footer>
    </div>
  );
}