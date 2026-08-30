import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Home.css";

/* -------------------------------------------------------------------------
   Small hook: reveals an element with a fade/slide-up animation the first
   time it scrolls into view. Used all over the page for the "on-scroll"
   entrance animations.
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
      { threshold: 0.15, ...options }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return [ref, visible];
}

/* Wrapper that applies the reveal animation to any children */
function Reveal({ children, className = "", delay = 0, as: Tag = "div" }) {
  const [ref, visible] = useReveal();
  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? "reveal-visible" : ""} ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
    >
      {children}
    </Tag>
  );
}

/* -------------------------------------------------------------------------
   Animated counter used in the stats band (250+, 120+, 10+, 24/7)
------------------------------------------------------------------------- */
function Counter({ end, suffix = "", duration = 1500 }) {
  const [count, setCount] = useState(0);
  const [ref, visible] = useReveal();

  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(tick);
      else setCount(end);
    }
    requestAnimationFrame(tick);
  }, [visible, end, duration]);

  return (
    <span ref={ref} className="stat-number">
      {count}
      {suffix}
    </span>
  );
}

/* -------------------------------------------------------------------------
   Icons (inline SVG, no external dependency required)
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
      <path
        d="M7 18a4 4 0 0 1-.6-7.96A5 5 0 0 1 16 8.5a3.5 3.5 0 0 1 1 6.9"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M7 18h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  Pen: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path
        d="M4 20l4-1 11-11-3-3L5 16l-1 4Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Trend: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M4 16l5-5 4 4 7-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 7h5v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Database: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <ellipse cx="12" cy="5.5" rx="7" ry="2.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5 5.5V18c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V5.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  ),
  Cart: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M3 4h2l2.4 12.2a2 2 0 0 0 2 1.6h7.2a2 2 0 0 0 2-1.6L20 8H6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="10" cy="21" r="1.4" fill="currentColor" />
      <circle cx="17" cy="21" r="1.4" fill="currentColor" />
    </svg>
  ),
  Users: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="17" cy="9" r="2.4" stroke="currentColor" strokeWidth="1.8" />
      <path d="M15.5 14.3c2.6.4 4.5 2.6 4.5 5.7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  Check: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 12.5l2.5 2.5L16 9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Arrow: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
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
  Pin: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M12 21s-7-6.3-7-11.5A7 7 0 0 1 19 9.5C19 14.7 12 21 12 21Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <circle cx="12" cy="9.5" r="2.3" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  ),
  Phone: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M6.6 10.8c1.2 2.4 3.2 4.4 5.6 5.6l1.9-1.9c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V19c0 .6-.4 1-1 1C10.6 20 4 13.4 4 5c0-.6.4-1 1-1h3.1c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.3 0 .7-.2 1l-1.9 1.9Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  ),
  Mail: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="m4 6.5 8 6.5 8-6.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

/* -------------------------------------------------------------------------
   Data
------------------------------------------------------------------------- */
const STATS = [
  { end: 250, suffix: "+", label: "Projects Completed" },
  { end: 120, suffix: "+", label: "Happy Clients" },
  { end: 10, suffix: "+", label: "Years Experience" },
  { end: 0, suffix: "24/7", label: "Technical Support", literal: true },
];

const SERVICES = [
  {
    icon: Icon.Website,
    title: "Website Development",
    desc: "Custom, scalable, and secure web applications tailored to your business needs.",
  },
  {
    icon: Icon.Mobile,
    title: "Mobile App Development",
    desc: "High-performance iOS and Android applications with native and cross-platform technologies.",
  },
  {
    icon: Icon.Code,
    title: "Software Solutions",
    desc: "Robust enterprise software architecture designed for operational efficiency.",
  },
  {
    icon: Icon.Cloud,
    title: "Cloud & DevOps",
    desc: "Seamless cloud integration and automated deployment pipelines for modern infrastructure.",
  },
  {
    icon: Icon.Pen,
    title: "UI/UX Design",
    desc: "Engaging and intuitive digital experiences centered around user behavior.",
  },
  {
    icon: Icon.Trend,
    title: "Digital Marketing & SEO",
    desc: "Data-driven strategies to increase visibility and drive organic growth.",
  },
];

const SOLUTIONS = [
  {
    icon: Icon.Database,
    title: "ERP Management System",
    desc: "Streamline your business operations with our comprehensive, modular ERP solutions.",
    path: "/solution#erp",
  },
  {
    icon: Icon.Cart,
    title: "E-Commerce Platform",
    desc: "Scalable online retail solutions with advanced inventory and payment management.",
    path: "/solution#ecommerce",
  },
  {
    icon: Icon.Users,
    title: "CRM & Automation",
    desc: "Enhance customer relationships and automate repetitive business workflows easily.",
    path: "/solution#crm",
  },
];

const CASE_STUDIES = [
  { tag: "WEBSITE", title: "Student Dashboard", grad: "cs-grad-1" },
  { tag: "Retail", title: "Global E-Commerce App", grad: "cs-grad-2" },
  { tag: "Healthcare", title: "Patient Management CRM", grad: "cs-grad-3" },
];

const TESTIMONIALS = [
  {
    quote:
      "Vetri IT Solutions completely transformed our business operations with their outstanding custom software. Highly recommended!",
    name: "Sarah Jenkins",
    role: "CEO, TechGrowth",
  },
  {
    quote:
      "Vetri IT Solutions completely transformed our business operations with their outstanding custom software. Highly recommended!",
    name: "Marcus Reynolds",
    role: "Founder, RetailFast",
  },
  {
    quote:
      "Their cloud integration strategy saved us thousands of dollars and made our infrastructure incredibly resilient.",
    name: "Elena Wong",
    role: "Founder, RetailFast",
  },
];

const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Solution", path: "/solution" },
  { label: "Service", path: "/service" },
  { label: "Contact", path: "/contact" },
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
export default function Home() {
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
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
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

      {/* ---------------- Hero ---------------- */}
      <section className="hero" id="home">
        <div className="hero-inner">
          <Reveal className="hero-copy">
            <h1 className="hero-title">
              Transforming Businesses Through{" "}
              <span className="text-gradient">Smart Digital Solutions</span>
            </h1>
            <p className="hero-sub">
              Vetri IT Solutions delivers innovative web, mobile, software, cloud, and
              AI-powered solutions for modern businesses.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-gradient">
                Get Free Consultation
              </Link>
              <Link to="/service" className="btn btn-outline">
                View Services
              </Link>
            </div>
          </Reveal>

          <Reveal className="hero-art" delay={150}>
            <div className="hero-art-panel">
              <div className="hero-device hero-laptop">
                <div className="hero-device-screen">
                  <span className="hero-device-logo">Vetri</span>
                </div>
              </div>
              <div className="hero-device hero-phone">
                <div className="hero-device-screen small">
                  <span className="hero-device-logo small">Vetri</span>
                </div>
              </div>
              <div className="hero-leaf" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Stats ---------------- */}
      <section className="stats">
        <div className="stats-grid">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 100} className="stat-card">
              {s.literal ? (
                <span className="stat-number">{s.suffix}</span>
              ) : (
                <Counter end={s.end} suffix={s.suffix} />
              )}
              <span className="stat-label">{s.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- Premium Services ---------------- */}
      <section className="section" id="service">
        <Reveal as="div" className="section-head">
          <h2>Our Premium Services</h2>
          <p>
            Comprehensive digital solutions tailored to elevate your business operations
            and user experiences.
          </p>
        </Reveal>

        <div className="grid grid-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 100} className="card service-card">
              <div className="icon-badge soft">
                <s.icon className="icon" />
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- Trusted Partner ---------------- */}
      <section className="section partner">
        <Reveal className="partner-image">
          <div className="partner-image-inner" />
        </Reveal>
        <Reveal className="partner-copy" delay={120}>
          <h2>Your Trusted Technology Partner</h2>
          <p>
            We help startups and enterprises grow by providing innovative, scalable, and
            reliable technology solutions that drive business success. Our mission is to
            bridge the gap between complex challenges and elegant digital solutions.
          </p>
          <div className="partner-checks">
            {["Experienced Team", "Custom Solutions", "On-Time Delivery", "Affordable Pricing"].map(
              (t) => (
                <div className="partner-check" key={t}>
                  <Icon.Check className="icon small" />
                  <span>{t}</span>
                </div>
              )
            )}
          </div>
        </Reveal>
      </section>

      {/* ---------------- Featured Solutions ---------------- */}
      <section className="section" id="solution">
        <Reveal as="div" className="section-head">
          <h2>Featured Solutions</h2>
          <p>
            Pre-built and customizable platforms to accelerate your digital
            transformation journey.
          </p>
        </Reveal>

        <div className="grid grid-3">
          {SOLUTIONS.map((s, i) => (
            <Reveal key={s.title} delay={i * 100} className="card solution-card">
              <div className="icon-badge solid">
                <s.icon className="icon light" />
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <Link to={s.path} className="link-arrow">
                Learn More <Icon.Arrow className="icon tiny" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- Process ---------------- */}
      <section className="section process">
        <Reveal as="div" className="section-head">
          <h2>Our Proven Process</h2>
          <p>A systematic approach to delivering high-quality digital products on time.</p>
        </Reveal>

        <Reveal className="process-badge" delay={100}>
          <div className="process-badge-ring">
            <div className="process-badge-core">
              <span>Requirement</span>
              <span>Analysis</span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---------------- Case Studies ---------------- */}
      <section className="section">
        <Reveal as="div" className="section-head">
          <h2>Featured Case Studies</h2>
          <p>Explore how we have helped businesses achieve their goals through technology.</p>
        </Reveal>

        <div className="grid grid-3">
          {CASE_STUDIES.map((c, i) => (
            <Reveal key={c.title} delay={i * 100} className="card case-card">
              <div className={`case-thumb ${c.grad}`} />
              <span className="badge">{c.tag}</span>
              <h3>{c.title}</h3>
              <button className="btn btn-outline small">View Case Study</button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- Testimonials ---------------- */}
      <section className="section testimonials">
        <Reveal as="div" className="section-head">
          <h2>What Our Clients Say</h2>
          <p>Real feedback from businesses that have partnered with Vetri IT Solutions.</p>
        </Reveal>

        <div className="grid grid-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name + i} delay={i * 100} className="testimonial-card">
              <p className="testimonial-quote">&ldquo;{t.quote}&rdquo;</p>
              <div className="testimonial-person">
                <span className="avatar">{t.name.charAt(0)}</span>
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- Footer ---------------- */}
      <footer className="footer" id="contact">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="brand">
              <span className="brand-mark small">V</span>
              <span className="brand-name">Vetri IT Solutions</span>
            </div>
            <p>
              Delivering innovative web, mobile, and software solutions for modern
              businesses worldwide.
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

        <div className="footer-bottom">
          © {new Date().getFullYear()} Vetri IT Solutions. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}