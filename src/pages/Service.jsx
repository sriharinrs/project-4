import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Service.css";

/* -------------------------------------------------------------------------
   Reveal-on-scroll hook / wrapper
------------------------------------------------------------------------- */
function useReveal(options = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, ...options }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return [ref, visible];
}

function Reveal({ children, className = "", delay = 0, as: Tag = "div", ...rest }) {
  const [ref, visible] = useReveal();
  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? "reveal-visible" : ""} ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* -------------------------------------------------------------------------
   Icons (inline SVG)
------------------------------------------------------------------------- */
const Icon = {
  Website: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <rect x="3" y="4" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3 9h18" stroke="currentColor" strokeWidth="1.8" />
      <path d="M7 21h10M9 18v3M15 18v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  Mobile: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <rect x="7" y="2.5" width="10" height="19" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M11 18h2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  Code: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M9 8 4 12l5 4M15 8l5 4-5 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Cloud: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M7 18a4 4 0 0 1-.6-7.96A5 5 0 0 1 16 8.5a3.5 3.5 0 0 1 1 6.9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 18h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  Pen: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M4 20l4-1 11-11-3-3L5 16l-1 4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  ),
  Trend: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M4 16l5-5 4 4 7-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 7h5v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Check: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 12.5l2.5 2.5L16 9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Brackets: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M9 6 4 12l5 6M15 6l5 6-5 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Layout: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10 4v16" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  ),
  Ts: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 9h4M10 9v7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M14.5 15.5c.4.6 1 1 1.8 1 1 0 1.7-.5 1.7-1.3 0-1.8-3.2-1.1-3.2-3 0-.8.7-1.3 1.6-1.3.7 0 1.3.3 1.6.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  Wind: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M3 8h11a2.5 2.5 0 1 0-2.5-2.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M3 13h15a2.5 2.5 0 1 1-2.5 2.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M3 18h9a2.5 2.5 0 1 0-2.5-2.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  ),
  Server: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <rect x="3.5" y="4" width="17" height="7" rx="1.7" stroke="currentColor" strokeWidth="1.7" />
      <rect x="3.5" y="13" width="17" height="7" rx="1.7" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="7" cy="7.5" r="1" fill="currentColor" />
      <circle cx="7" cy="16.5" r="1" fill="currentColor" />
    </svg>
  ),
  Terminal: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M7 9l3 3-3 3M13 15h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Database: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <ellipse cx="12" cy="5.5" rx="7" ry="2.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5 5.5V18c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V5.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  ),
  Cube: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M12 3 3 8v8l9 5 9-5V8l-9-5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M3 8l9 5 9-5M12 13v8" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  ),
  Layers: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M12 3 3 8l9 5 9-5-9-5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M3 12l9 5 9-5M3 16l9 5 9-5" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  ),
  Facebook: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.25-1.5 1.55-1.5h1.65V3.7C15.9 3.6 15 3.5 14 3.5c-2.6 0-4.4 1.6-4.4 4.5v2H7v3.1h2.6V21h3.9Z" />
    </svg>
  ),
  Twitter: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M22 5.9c-.7.3-1.5.6-2.3.7.8-.5 1.4-1.3 1.7-2.3-.8.5-1.7.8-2.6 1a4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.4 4.6a4.1 4.1 0 0 0 1.3 5.5c-.7 0-1.3-.2-1.9-.5v.1c0 2 1.4 3.6 3.3 4a4.2 4.2 0 0 1-1.9.1 4.1 4.1 0 0 0 3.8 2.9A8.3 8.3 0 0 1 2 18.4a11.6 11.6 0 0 0 6.3 1.9c7.5 0 11.7-6.3 11.7-11.7v-.5c.8-.6 1.5-1.3 2-2.2Z" />
    </svg>
  ),
  LinkedIn: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M6.9 8.6H3.6V20h3.3V8.6ZM5.3 3.5A1.9 1.9 0 1 0 5.3 7.3 1.9 1.9 0 0 0 5.3 3.5ZM20.4 20h-3.3v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3v6h-3.3V8.6h3.2v1.5h.05c.44-.8 1.5-1.6 3.1-1.6 3.3 0 3.9 2.2 3.9 5V20Z" />
    </svg>
  ),
  Instagram: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </svg>
  ),
};

/* -------------------------------------------------------------------------
   Data
------------------------------------------------------------------------- */
const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Solution", path: "/solution" },
  { label: "Service", path: "/service" },
  { label: "Contact", path: "/contact" },
];

const SERVICES = [
  {
    id: "website-development",
    icon: Icon.Website,
    title: "Website Development",
    desc: "Custom, scalable, and secure web applications tailored to your business needs, built with modern frontend and backend technologies.",
    points: [
      "React & Vue.js Frontends",
      "Scalable Node.js Backends",
      "Secure Cloud Architectures",
      "Progressive Web Apps (PWAs)",
    ],
    thumb: "thumb-website",
  },
  {
    id: "mobile-app-development",
    icon: Icon.Mobile,
    title: "Mobile App Development",
    desc: "High-performance iOS and Android applications utilizing both native approaches and modern cross-platform frameworks.",
    points: [
      "Native iOS & Android Apps",
      "Cross-platform Flutter Apps",
      "High Performance Interfaces",
      "Seamless API Integrations",
    ],
    thumb: "thumb-mobile",
  },
  {
    id: "software-solutions",
    icon: Icon.Code,
    title: "Software Solutions",
    desc: "Robust enterprise software architecture designed for operational efficiency, automation, and long-term business scale.",
    points: [
      "Custom ERP & CRM Systems",
      "Business Process Automation",
      "Legacy System Modernization",
      "Secure Enterprise Platforms",
    ],
    thumb: "thumb-software",
  },
  {
    id: "cloud-devops",
    icon: Icon.Cloud,
    title: "Cloud & DevOps",
    desc: "Seamless cloud integration, migration strategies, and automated deployment pipelines for a modern, resilient infrastructure.",
    points: [
      "AWS, Azure & GCP Migration",
      "CI/CD Pipeline Automation",
      "Kubernetes Orchestration",
      "24/7 Monitoring & Support",
    ],
    thumb: "thumb-cloud",
  },
  {
    id: "ui-ux-design",
    icon: Icon.Pen,
    title: "UI/UX Design",
    desc: "Engaging and intuitive digital experiences centered around user behavior, accessibility, and cutting-edge aesthetics.",
    points: [
      "User Research & Journey Mapping",
      "Wireframing & Prototyping",
      "High-Fidelity UI Design",
      "Usability Testing & Iteration",
    ],
    thumb: "thumb-uiux",
  },
  {
    id: "digital-marketing-seo",
    icon: Icon.Trend,
    title: "Digital Marketing & SEO",
    desc: "Data-driven strategies designed to increase search visibility, drive organic growth, and maximize your return on investment.",
    points: [
      "Search Engine Optimization",
      "Pay-Per-Click Campaigns",
      "Social Media Strategy",
      "Conversion Rate Optimization",
    ],
    thumb: "thumb-marketing",
  },
];

const TECH_GROUPS = [
  {
    heading: "Frontend Technologies",
    items: [
      { icon: Icon.Brackets, label: "React.js" },
      { icon: Icon.Brackets, label: "Vue.js" },
      { icon: Icon.Layout, label: "Next.js" },
      { icon: Icon.Ts, label: "TypeScript" },
      { icon: Icon.Wind, label: "Tailwind CSS" },
    ],
  },
  {
    heading: "Backend & Database",
    items: [
      { icon: Icon.Server, label: "Node.js" },
      { icon: Icon.Terminal, label: "Python" },
      { icon: Icon.Database, label: "PostgreSQL" },
      { icon: Icon.Database, label: "MongoDB" },
      { icon: Icon.Cube, label: "Redis" },
    ],
  },
  {
    heading: "Cloud & Mobile",
    items: [
      { icon: Icon.Cloud, label: "AWS" },
      { icon: Icon.Cloud, label: "Azure" },
      { icon: Icon.Mobile, label: "Flutter" },
      { icon: Icon.Mobile, label: "React Native" },
      { icon: Icon.Layers, label: "Docker" },
    ],
  },
];

const FOOTER_COLS = [
  {
    heading: "Quick Links",
    items: [
      { label: "About Us", path: "/about" },
      { label: "Our Process", path: "/about#process" },
      { label: "Portfolio", path: "/solution" },
      { label: "Testimonials", path: "/#testimonials" },
      { label: "Contact Us", path: "/contact" },
    ],
  },
  {
    heading: "Services",
    items: [
      { label: "Website Development", path: "/service#website-development" },
      { label: "Mobile App Development", path: "/service#mobile-app-development" },
      { label: "Software Solutions", path: "/service#software-solutions" },
      { label: "Cloud & DevOps", path: "/service#cloud-devops" },
      { label: "UI/UX Design", path: "/service#ui-ux-design" },
    ],
  },
  {
    heading: "Legal",
    items: [
      { label: "Privacy Policy", path: "/privacy-policy" },
      { label: "Terms of Service", path: "/terms-of-service" },
      { label: "Cookie Policy", path: "/cookie-policy" },
      { label: "Security", path: "/security" },
    ],
  },
];

/* -------------------------------------------------------------------------
   Page
------------------------------------------------------------------------- */
export default function Service() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="vetri-page">
      {/* ---------------- Navbar ---------------- */}
      <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
        <div className="nav-inner">
          <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark">V</span>
            <span className="brand-name">Vetri IT Solutions</span>
          </Link>

          <nav className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <Link to="/contact" className="btn btn-gradient nav-cta">
            Get Consultation
          </Link>

          <button
            className={`nav-toggle ${menuOpen ? "nav-toggle-open" : ""}`}
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* ---------------- Page hero ---------------- */}
      <section className="section page-hero">
        <Reveal as="div" className="section-head">
          <h1 className="text-gradient">Our Premium Services</h1>
          <p>
            End-to-end technology solutions designed to accelerate your business growth,
            optimize operations, and drive successful digital transformation.
          </p>
        </Reveal>
      </section>

      {/* ---------------- Services grid ---------------- */}
      <section className="section services-section">
        <div className="grid grid-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} id={s.id} delay={(i % 3) * 100} className="card service-card">
              <div className={`service-thumb ${s.thumb}`} />
              <div className="service-head">
                <div className="icon-badge soft">
                  <s.icon className="icon" />
                </div>
                <h3>{s.title}</h3>
              </div>
              <p>{s.desc}</p>
              <ul className="check-list">
                {s.points.map((pt) => (
                  <li key={pt}>
                    <Icon.Check className="icon small" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- Technologies We Master ---------------- */}
      <section className="section tech-section">
        <Reveal as="div" className="section-head">
          <h2>Technologies We Master</h2>
          <p>
            We leverage modern frameworks and reliable platforms to build scalable,
            high-performing digital solutions.
          </p>
        </Reveal>

        {TECH_GROUPS.map((group, gi) => (
          <div className="tech-group" key={group.heading}>
            <Reveal as="h3" className="tech-group-title" delay={gi * 60}>
              {group.heading}
            </Reveal>
            <div className="tech-grid">
              {group.items.map((t, i) => (
                <Reveal key={t.label} delay={i * 70} className="tech-card">
                  <t.icon className="icon tech-icon" />
                  <span>{t.label}</span>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* ---------------- CTA banner ---------------- */}
      <section className="section cta-section">
        <Reveal className="cta-banner">
          <h2>Ready to Transform Your Business?</h2>
          <p>
            Partner with Vetri IT Solutions to build innovative, scalable, and secure digital
            products. Let&rsquo;s discuss your project and discover how we can help you achieve
            your goals today.
          </p>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-white">
              Get Free Consultation
            </Link>
            <Link to="/contact" className="btn btn-ghost">
              Contact Our Experts
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ---------------- Footer ---------------- */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand">
              <span className="brand-mark small">V</span>
              <span className="brand-name">Vetri IT Solutions</span>
            </Link>
            <p>
              Delivering innovative web, mobile, and software solutions for modern businesses
              worldwide.
            </p>
            <div className="social-row">
              <a href="#" aria-label="Facebook"><Icon.Facebook className="icon small" /></a>
              <a href="#" aria-label="Twitter"><Icon.Twitter className="icon small" /></a>
              <a href="#" aria-label="LinkedIn"><Icon.LinkedIn className="icon small" /></a>
              <a href="#" aria-label="Instagram"><Icon.Instagram className="icon small" /></a>
            </div>
          </div>

          {FOOTER_COLS.map((col) => (
            <div className="footer-col" key={col.heading}>
              <h4>{col.heading}</h4>
              <ul>
                {col.items.map((item) => (
                  <li key={item.label}>
                    <Link to={item.path}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">© {new Date().getFullYear()} Vetri IT Solutions. All Rights Reserved.</div>
      </footer>
    </div>
  );
}