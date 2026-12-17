import React, { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  ArrowUpRight,
  BadgeCheck,
  Brain,
  Briefcase,
  ChevronDown,
  Download,
  FileText,
  FolderGit2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Send,
  Trophy,
  User,
  X,
} from "lucide-react";
import "./awwwards.css";
import {
  profile,
  experiences,
  projects,
  skillGroups,
  degrees,
  awards,
  publications,
  certifications,
  FEATURED_CERTS,
  FEATURED_PROJECTS,
  SKILL_LEVELS,
  type SkillLevel,
} from "./data";

const pad = (n: number) => String(n).padStart(2, "0");

const NAV_ITEMS = [
  { id: "about", label: "About", icon: User },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "skills", label: "Skills", icon: Brain },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "awards", label: "Awards", icon: Trophy },
  { id: "publications", label: "Publications", icon: FileText },
  { id: "certifications", label: "Certifications", icon: BadgeCheck },
  { id: "contact", label: "Contact", icon: Send },
];

/* Section number shown in each heading, derived from nav order */
const sectionIndex = (id: string) =>
  pad(NAV_ITEMS.findIndex((n) => n.id === id) + 1);

/* Skill level as filled bars (4 = Expert … 1 = Beginner), readable without color */
const LevelBars: React.FC<{ level: SkillLevel }> = ({ level }) => {
  const filled = SKILL_LEVELS.length - SKILL_LEVELS.indexOf(level);
  return (
    <span className="lvl-bars" role="img" aria-label={`${level} level`} title={level}>
      {SKILL_LEVELS.map((_, i) => (
        <span key={i} className={i < filled ? "on" : ""} />
      ))}
    </span>
  );
};

/* Reveal-on-scroll for every [data-reveal] element */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* Scroll progress bar */
function useScrollProgress(progressRef: React.RefObject<HTMLDivElement>) {
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (progressRef.current)
        progressRef.current.style.transform = `scaleX(${p})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [progressRef]);
}

/* Active-section tracking for the sidebar */
function useScrollSpy(setActive: (id: string) => void) {
  useEffect(() => {
    const sections = NAV_ITEMS.map((n) =>
      document.getElementById(n.id)
    ).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [setActive]);
}

/* Custom cursor (fine pointers only) */
function useCursor(
  dotRef: React.RefObject<HTMLDivElement>,
  ringRef: React.RefObject<HTMLDivElement>
) {
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let x = 0,
      y = 0,
      rx = 0,
      ry = 0,
      raf = 0;
    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${x}px, ${y}px)`;
        dotRef.current.classList.add("is-awake");
      }
      ringRef.current?.classList.add("is-awake");
      if (!raf) raf = requestAnimationFrame(loop);
    };
    /* Ease the ring toward the pointer; stop the loop once it settles */
    const loop = () => {
      rx += (x - rx) * 0.14;
      ry += (y - ry) * 0.14;
      if (ringRef.current)
        ringRef.current.style.transform = `translate(${rx}px, ${ry}px)`;
      raf =
        Math.abs(x - rx) + Math.abs(y - ry) > 0.2
          ? requestAnimationFrame(loop)
          : 0;
    };
    const onOver = (e: MouseEvent) => {
      const hot = (e.target as HTMLElement).closest("a, button");
      ringRef.current?.classList.toggle("is-hover", !!hot);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf);
    };
  }, [dotRef, ringRef]);
}

const marqueeWords = [
  "AI Agents",
  "LLM Evaluation",
  "Faithfulness Checkers",
  "RAG",
  "Causal Inference",
  "Optimization",
  "Formal Verification",
];

const SectionHead: React.FC<{
  index: string;
  title: string;
  note?: string;
}> = ({ index, title, note }) => (
  <div className="aw-section-head" data-reveal>
    <span className="aw-section-index">{index}</span>
    <h2 className="aw-section-title">
      <span className="ghost">{title}</span>
    </h2>
    {note && <span className="aw-section-note">{note}</span>}
  </div>
);

const AwwwardsSite: React.FC = () => {
  const progressRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const [collapsed, setCollapsed] = useState(
    () => window.innerWidth >= 900 && window.innerWidth < 1150
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 900);
  const [active, setActive] = useState("about");
  const [showAllCerts, setShowAllCerts] = useState(false);
  const visibleCerts = showAllCerts
    ? certifications
    : certifications.slice(0, FEATURED_CERTS);
  const [showAllProjects, setShowAllProjects] = useState(false);
  /* Experience cards show their first point; the rest open per card. */
  const [openXp, setOpenXp] = useState<Set<number>>(() => new Set());
  const toggleXp = (i: number) =>
    setOpenXp((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  const visibleProjects = showAllProjects
    ? projects
    : projects.slice(0, FEATURED_PROJECTS);
  const projMoreRef = useRef<HTMLButtonElement>(null);
  const certMoreRef = useRef<HTMLButtonElement>(null);
  /* Collapsing a list removes rows above its button, which would jump the
     page; scroll by the same amount so the button stays where it was. */
  const toggleKeepingPlace = (
    btn: HTMLButtonElement | null,
    collapsing: boolean,
    flip: () => void
  ) => {
    const before = btn ? btn.getBoundingClientRect().top : 0;
    flushSync(flip);
    if (collapsing && btn)
      window.scrollBy({
        top: btn.getBoundingClientRect().top - before,
        behavior: "instant",
      });
  };

  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth < 900;
      setIsMobile(mobile);
      if (!mobile) setDrawerOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useReveal();
  useScrollProgress(progressRef);
  useScrollSpy(setActive);
  useCursor(dotRef, ringRef);

  /* Scroll to a section and move keyboard focus into it, so the next Tab
     continues there instead of jumping back to the sidebar or the hero. */
  const goTo = (id: string) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: reduce ? "instant" : "smooth" });
    el?.focus({ preventScroll: true });
    setDrawerOpen(false);
  };

  const totalSkills = skillGroups.reduce((n, g) => n + g.skills.length, 0);
  const expertSkills = skillGroups.reduce(
    (n, g) => n + g.skills.filter((s) => s.level === "Expert").length,
    0
  );

  const shellClass = [
    "aw-shell",
    collapsed ? "sb-collapsed" : "",
    drawerOpen ? "sb-open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={shellClass}>
      <div className="aw-noise" aria-hidden="true" />
      <div className="aw-progress" ref={progressRef} aria-hidden="true" />
      <div className="aw-cursor-dot" ref={dotRef} aria-hidden="true" />
      <div className="aw-cursor-ring" ref={ringRef} aria-hidden="true" />

      {/* ===== MOBILE BURGER ===== */}
      <button
        className="sb-burger"
        aria-label={drawerOpen ? "Close menu" : "Open menu"}
        onClick={() => setDrawerOpen((v) => !v)}
      >
        {drawerOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
      <div className="sb-overlay" onClick={() => setDrawerOpen(false)} />

      {/* ===== SIDEBAR ===== */}
      <aside className="sb">
        {!isMobile && (
          <div className="sb-head">
            <button
              className="sb-toggle"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              onClick={() => setCollapsed((v) => !v)}
            >
              {collapsed ? (
                <PanelLeftOpen size={16} />
              ) : (
                <PanelLeftClose size={16} />
              )}
            </button>
          </div>
        )}

        <nav className="sb-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div className="sb-item-group" key={item.id}>
                <button
                  className={`sb-item ${active === item.id ? "active" : ""}`}
                  aria-current={active === item.id ? "location" : undefined}
                  onClick={() => goTo(item.id)}
                >
                  <span className="ico">
                    <Icon size={18} />
                  </span>
                  <span className="lbl">{item.label}</span>
                </button>
                <span className="sb-tip" aria-hidden="true">
                  {item.label}
                </span>
              </div>
            );
          })}
        </nav>

        <div className="sb-foot">
          <a className="sb-cta" href={`mailto:${profile.email}`}>
            <Mail size={16} />
            <span className="lbl">Let’s talk</span>
          </a>
          <div className="sb-socials">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={17} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={17} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <Mail size={17} />
            </a>
          </div>
        </div>
      </aside>

      {/* ===== MAIN ===== */}
      <div className="aw-main" id="top">
        {/* ===== HERO ===== */}
        <header className="aw-hero">
          <div className="aw-hero-orb one" aria-hidden="true" />
          <div className="aw-hero-orb two" aria-hidden="true" />

          <div className="aw-hero-meta">
            <span className="dot" />
            <span>
              {profile.title} · {profile.years} Years Experience ·{" "}
              {profile.location}
            </span>
          </div>

          <h1 className="aw-hero-title">
            <span className="line">
              <span className="fill">{profile.first}</span>
            </span>
            <span className="line">
              <span className="stroke">{profile.last}</span>
            </span>
          </h1>

          <div className="aw-hero-sub">
            <p className="aw-hero-blurb">
              I build <strong>AI tools that people use</strong>, and I check
              whether what the models write{" "}
              <strong>matches its source</strong>.
            </p>
            <div className="aw-hero-actions">
              <a
                className="aw-btn aw-btn-primary"
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  goTo("projects");
                }}
              >
                View work
                <ArrowUpRight size={17} className="aw-btn-arrow" />
              </a>
              <a
                className="aw-btn aw-btn-ghost"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={16} /> GitHub
              </a>
              <a
                className="aw-btn aw-btn-ghost"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
              {profile.resume && (
                <a
                  className="aw-btn aw-btn-ghost"
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Download size={16} /> Résumé
                </a>
              )}
            </div>
          </div>

          <div className="aw-hero-stats">
            {[
              [profile.years, "Years experience"],
              [String(projects.length), "Projects"],
              [String(publications.length), "Papers & preprints"],
              [String(certifications.length), "Certifications"],
            ].map(([num, label]) => (
              <div key={label}>
                <div className="aw-stat-num">{num}</div>
                <div className="aw-stat-label">{label}</div>
              </div>
            ))}
          </div>

          <div className="aw-scroll-hint">Scroll</div>

          <div className="aw-marquee" aria-hidden="true">
            <div className="aw-marquee-track">
              {[0, 1].map((copy) => (
                <React.Fragment key={copy}>
                  {marqueeWords.map((w) => (
                    <span className="aw-marquee-item" key={`${copy}-${w}`}>
                      {w} <span className="star">✦</span>
                    </span>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </div>
        </header>

        {/* ===== ABOUT ===== */}
        <section className="aw-section" tabIndex={-1} id="about">
          <SectionHead index={sectionIndex("about")} title="About Me" note="Who I am" />
          <div className="aw-about-grid">
            <div data-reveal>
              <p className="aw-about-lede">
                An <strong>AI engineer &amp; independent researcher</strong>{" "}
                who builds with language models and checks what they write.
              </p>
              {profile.about.map((p) => (
                <p className="aw-about-body" key={p.slice(0, 24)}>
                  {p}
                </p>
              ))}
              <div className="aw-research" data-reveal>
                <span className="aw-research-label">Research interests</span>
                <p className="aw-research-body">{profile.researchInterests}</p>
              </div>
              <div className="aw-expertise">
                {profile.expertise.map((e) => (
                  <span className="aw-chip" key={e}>
                    {e}
                  </span>
                ))}
              </div>
              <div className="aw-touch-grid">
                <a className="aw-touch" href={`mailto:${profile.email}`}>
                  <span className="ico">
                    <Mail size={17} />
                  </span>
                  <span>
                    <div className="lbl">Email</div>
                    <div className="val">{profile.email}</div>
                  </span>
                </a>
                <a
                  className="aw-touch"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="ico">
                    <Github size={17} />
                  </span>
                  <span>
                    <div className="lbl">GitHub</div>
                    <div className="val">See my code</div>
                  </span>
                </a>
                <a
                  className="aw-touch"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="ico">
                    <Linkedin size={17} />
                  </span>
                  <span>
                    <div className="lbl">LinkedIn</div>
                    <div className="val">Connect with me</div>
                  </span>
                </a>
              </div>
            </div>
            <div
              className="aw-portrait"
              data-reveal
              style={{ "--d": "0.15s" } as React.CSSProperties}
            >
              <div className="aw-portrait-frame">
                <img
                  src={profile.portrait}
                  alt={`Portrait of ${profile.name}`}
                  width={460}
                  height={460}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ===== EXPERIENCE ===== */}
        <section className="aw-section" tabIndex={-1} id="experience">
          <SectionHead
            index={sectionIndex("experience")}
            title="Experience"
            note="Career timeline"
          />
          <div className="aw-xp-list">
            {experiences.map((xp, i) => {
              const open = openXp.has(i);
              const bodyId = `xp-points-${i}`;
              const [first, ...rest] = xp.points;
              return (
                /* open state lives in data-open, not className: the scroll
                   reveal adds an "is-in" class that a className rewrite
                   would wipe, hiding the whole card */
                <article
                  className="aw-xp-row"
                  data-open={open}
                  key={`${xp.company}-${xp.role}`}
                  data-reveal
                  style={
                    {
                      "--d": `${Math.min(i * 0.06, 0.3)}s`,
                    } as React.CSSProperties
                  }
                >
                  <div className="aw-xp-head">
                    <div className="aw-xp-duration">
                      {xp.duration}
                      {xp.location && (
                        <div className="aw-xp-loc">{xp.location}</div>
                      )}
                      {xp.kind && (
                        <span
                          className={`aw-xp-kind ${xp.kind.toLowerCase()}`}
                        >
                          {xp.kind}
                        </span>
                      )}
                    </div>
                    <div className="aw-xp-id">
                      {xp.logo ? (
                        <img
                          className="aw-logo-img"
                          src={xp.logo}
                          alt={xp.company}
                          loading="lazy"
                        />
                      ) : (
                        <span className="aw-logo-mono" aria-hidden="true">
                          {xp.company
                            .split(" ")
                            .slice(0, 2)
                            .map((w) => w[0])
                            .join("")}
                        </span>
                      )}
                      <div>
                        <h3 className="aw-xp-role">{xp.role}</h3>
                        <div className="aw-xp-company">{xp.company}</div>
                      </div>
                    </div>
                  </div>
                  {/* the first point always shows; the rest open on demand */}
                  <div className="aw-xp-detail">
                    <ul className="aw-xp-points">
                      <li>{first}</li>
                    </ul>
                    {rest.length > 0 && (
                      <>
                        <div className="aw-xp-body" id={bodyId}>
                          <div className="aw-xp-body-inner">
                            <ul className="aw-xp-points">
                              {rest.map((p) => (
                                <li key={p.slice(0, 32)}>{p}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        <button
                          type="button"
                          className="aw-xp-toggle"
                          aria-expanded={open}
                          aria-controls={bodyId}
                          aria-label={
                            open
                              ? `Show less for ${xp.role}`
                              : `Show ${rest.length} more ${
                                  rest.length === 1 ? "point" : "points"
                                } for ${xp.role}`
                          }
                          onClick={() => toggleXp(i)}
                        >
                          <span>
                            {open ? "Show less" : `${rest.length} more`}
                          </span>
                          <ChevronDown size={16} aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ===== EDUCATION ===== */}
        <section className="aw-section" tabIndex={-1} id="education">
          <SectionHead index={sectionIndex("education")} title="Education" note="Academic journey" />
          <div className="aw-edu-grid">
            {degrees.map((d, i) => (
              <div
                className="aw-edu-card"
                key={d.program}
                data-reveal
                style={{ "--d": `${i * 0.1}s` } as React.CSSProperties}
              >
                <div className="aw-edu-gpa">
                  <div className="num">{d.gpa}</div>
                  <div className="cap">GPA</div>
                </div>
                <div className="aw-edu-top">
                  <img
                    className="aw-logo-img"
                    src={d.logo}
                    alt={d.university}
                    loading="lazy"
                  />
                  <div className="aw-edu-level">{d.level}</div>
                </div>
                <h3 className="aw-edu-program">{d.program}</h3>
                <div className="aw-edu-school">{d.university}</div>
                <div className="aw-edu-meta">
                  <span>{d.duration}</span>
                  <span>
                    <MapPin
                      size={12}
                      style={{ verticalAlign: "-1px", marginRight: 4 }}
                    />
                    {d.location}
                  </span>
                </div>
                <p className="aw-edu-desc">{d.description}</p>
                <div className="aw-proj-tags">
                  {d.skills.map((s) => (
                    <span className="aw-tag" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===== SKILLS ===== */}
        <section className="aw-section" tabIndex={-1} id="skills">
          <SectionHead index={sectionIndex("skills")} title="Skills" note="The toolbox" />
          <div className="aw-skills-groups">
            {skillGroups.map((g, i) => (
              <div
                className="aw-skill-group"
                key={g.category}
                data-reveal
                style={{ "--d": `${(i % 3) * 0.08}s` } as React.CSSProperties}
              >
                <h3 className="aw-skill-cat">{g.category}</h3>
                <div className="aw-skill-chips">
                  {g.skills.map((s) => (
                    <span className="aw-skill" key={s.name}>
                      {s.name}
                      <LevelBars level={s.level} />
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="aw-skill-stats" data-reveal>
            {[
              [String(totalSkills), "Total skills"],
              [String(skillGroups.length), "Categories"],
              [String(expertSkills), "Expert level"],
            ].map(([num, cap]) => (
              <div className="aw-skill-stat" key={cap}>
                <div className="num">{num}</div>
                <div className="cap">{cap}</div>
              </div>
            ))}
          </div>
          <div className="aw-skill-legend" data-reveal>
            {SKILL_LEVELS.map((l) => (
              <span key={l}>
                <LevelBars level={l} /> {l}
              </span>
            ))}
          </div>
        </section>

        {/* ===== PROJECTS ===== */}
        <section className="aw-section" tabIndex={-1} id="projects">
          <SectionHead
            index={sectionIndex("projects")}
            title="Projects"
            note={`${projects.length} projects`}
          />
          <div className="aw-proj-grid" id="proj-list">
            {visibleProjects.map((pr, i) => (
              <a
                className="aw-proj-card"
                key={pr.name}
                href={pr.url}
                target="_blank"
                rel="noreferrer"
                data-reveal={i < FEATURED_PROJECTS ? "" : undefined}
                style={{ "--d": `${(i % 3) * 0.08}s` } as React.CSSProperties}
              >
                <div className="aw-proj-media">
                  <span className="aw-proj-num">{pad(i + 1)}</span>
                  <span className="aw-proj-arrow">
                    <ArrowUpRight size={16} />
                  </span>
                  <img src={pr.image} alt={pr.name} loading="lazy" />
                </div>
                <div className="aw-proj-body">
                  <h3 className="aw-proj-name">{pr.name}</h3>
                  <p className="aw-proj-desc">{pr.description}</p>
                  <div className="aw-proj-tags">
                    {pr.tags.map((t) => (
                      <span className="aw-tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
          {projects.length > FEATURED_PROJECTS && (
            <button
              ref={projMoreRef}
              className="aw-btn aw-btn-ghost aw-certs-more"
              aria-expanded={showAllProjects}
              aria-controls="proj-list"
              onClick={() =>
                toggleKeepingPlace(projMoreRef.current, showAllProjects, () =>
                  setShowAllProjects((v) => !v)
                )
              }
            >
              {showAllProjects
                ? "Show fewer"
                : `Show all ${projects.length} projects`}
            </button>
          )}
        </section>

        {/* ===== AWARDS ===== */}
        <section className="aw-section" tabIndex={-1} id="awards">
          <SectionHead
            index={sectionIndex("awards")}
            title="Awards"
            note="Recognition & honors"
          />
          <div className="aw-recog-grid">
            {awards.map((a) => (
              <div className="aw-recog-card" key={a.name} data-reveal>
                <div className="aw-recog-head">
                  <span className="aw-recog-tag">{a.category}</span>
                  <img
                    className="aw-logo-img"
                    src={a.logo}
                    alt={a.org}
                    loading="lazy"
                  />
                </div>
                <h3 className="aw-recog-name">{a.name}</h3>
                <div className="aw-recog-org">
                  {a.org} · <span className="year">{a.year}</span>
                </div>
                <p className="aw-recog-desc">{a.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ===== PUBLICATIONS ===== */}
        <section className="aw-section" tabIndex={-1} id="publications">
          <SectionHead
            index={sectionIndex("publications")}
            title="Publications"
            note="Research contributions"
          />
          <div className="aw-pub-list">
            {publications.map((p) => (
              <div className="aw-recog-card" key={p.name} data-reveal>
                <div className="aw-recog-head">
                  <span
                    className={`aw-recog-tag ${
                      p.type === "In Preparation"
                        ? "is-prep"
                        : p.type === "Preprint"
                          ? "is-preprint"
                          : ""
                    }`}
                  >
                    {p.type} · {p.year}
                  </span>
                  {p.logo ? (
                    <img
                      className="aw-logo-img"
                      src={p.logo}
                      alt={p.venue}
                      loading="lazy"
                    />
                  ) : (
                    <span className="aw-logo-mono" aria-hidden="true">
                      <FileText size={20} />
                    </span>
                  )}
                </div>
                <h3 className="aw-recog-name">{p.name}</h3>
                <div className="aw-recog-org">{p.venue}</div>
                <p className="aw-recog-desc">{p.summary}</p>
                {p.url && (
                  <a
                    className="aw-recog-link"
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Read paper <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ===== CERTIFICATIONS ===== */}
        <section className="aw-section" tabIndex={-1} id="certifications">
          <SectionHead
            index={sectionIndex("certifications")}
            title="Certifications"
            note={`${certifications.length} certificates`}
          />
          <div className="aw-certs" id="cert-list">
            {visibleCerts.map((c, i) => (
              <a
                className="aw-cert-row"
                key={c.name}
                href={c.url}
                target="_blank"
                rel="noreferrer"
                data-reveal={i < FEATURED_CERTS ? "" : undefined}
                style={{ "--d": `${(i % 2) * 0.06}s` } as React.CSSProperties}
              >
                <img
                  className="aw-cert-logo"
                  src={c.logo}
                  alt=""
                  loading="lazy"
                />
                <span className="aw-cert-name">{c.name}</span>
                <span className="aw-cert-cat">{c.category}</span>
                <span className="aw-cert-meta">
                  {c.issuer}
                  <br />
                  {c.year}
                </span>
              </a>
            ))}
          </div>
          {certifications.length > FEATURED_CERTS && (
            <button
              ref={certMoreRef}
              className="aw-btn aw-btn-ghost aw-certs-more"
              aria-expanded={showAllCerts}
              aria-controls="cert-list"
              onClick={() =>
                toggleKeepingPlace(certMoreRef.current, showAllCerts, () =>
                  setShowAllCerts((v) => !v)
                )
              }
            >
              {showAllCerts
                ? "Show fewer"
                : `Show all ${certifications.length} certificates`}
            </button>
          )}
        </section>

        {/* ===== CONTACT ===== */}
        <section className="aw-section aw-contact" tabIndex={-1} id="contact">
          <div data-reveal>
            <div className="aw-contact-kicker">
              {sectionIndex("contact")} · Get in touch
            </div>
            <h2 className="aw-contact-title">
              <a href={`mailto:${profile.email}`}>Let’s build something</a>
            </h2>
            <p className="aw-contact-sub">
              Have model output that needs checking, an LLM tool that needs
              shipping, or a team that needs an AI engineer? My inbox is open.
            </p>
            <div className="aw-contact-actions">
              <a
                className="aw-btn aw-btn-primary"
                href={`mailto:${profile.email}`}
              >
                <Mail size={16} /> {profile.email}
              </a>
              <a
                className="aw-btn aw-btn-ghost"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={16} /> GitHub
              </a>
              <a
                className="aw-btn aw-btn-ghost"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
              {profile.resume && (
                <a
                  className="aw-btn aw-btn-ghost"
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Download size={16} /> Résumé
                </a>
              )}
            </div>
          </div>
        </section>

        {/* ===== FOOTER ===== */}
        <footer className="aw-footer">
          <span>
            © {new Date().getFullYear()} {profile.name} · {profile.title}
          </span>
          <div className="aw-footer-socials">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={16} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <Mail size={16} />
            </a>
          </div>
          <span>Designed & built with React</span>
        </footer>
      </div>
    </div>
  );
};

export default AwwwardsSite;
