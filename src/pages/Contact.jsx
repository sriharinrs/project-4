import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Contact.css";

/* -------------------------------------------------------------------------
   Reveal-on-scroll hook / wrapper (fade + slide up the first time an
   element enters the viewport)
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
   Icons (inline SVG — no external icon library required)
------------------------------------------------------------------------- */
const Icon = {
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
  Pin: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M12 21s-7-6.3-7-11.5A7 7 0 0 1 19 9.5C19 14.7 12 21 12 21Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <circle cx="12" cy="9.5" r="2.3" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  ),
  Clock: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12 7v5l3.2 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Chat: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M4 5h16v11H8l-4 4V5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M8 10h8M8 13h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  Rocket: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M12 3c3 1.5 5 4.7 5 8.5 0 2-.6 3.7-1.5 5L12 20l-3.5-3.5c-.9-1.3-1.5-3-1.5-5C7 7.7 9 4.5 12 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <circle cx="12" cy="10.5" r="1.8" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9 17.5 7 21M15 17.5l2 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  Cap: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M12 4 2 9l10 5 10-5-10-5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M21 9v6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  ),
  Headset: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M4 13v-1a8 8 0 0 1 16 0v1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <rect x="3" y="13" width="4" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
      <rect x="17" y="13" width="4" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
      <path d="M19 19v1a3 3 0 0 1-3 3h-3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  ),
  Chevron: (p) => (
    <svg viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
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

const INFO_CARDS = [
  {
    icon: Icon.Phone,
    title: "Phone Support",
    lines: ["+91 8438558527", "+91 8438164827"],
  },
  {
    icon: Icon.Mail,
    title: "Email Address",
    lines: ["vetritechnologysolutions", "@gmail.com"],
  },
  {
    icon: Icon.Pin,
    title: "Office Address",
    lines: ["Surandai Bus Stand Backside", "Surandai, Tenkasi – 627859"],
  },
  {
    icon: Icon.Clock,
    title: "Working Hours",
    lines: ["Monday – Saturday", "9:00 AM – 6:00 PM"],
  },
];

const WHY_CARDS = [
  {
    icon: Icon.Chat,
    title: "100% Free Consultation",
    desc: "Get expert advice on your project or career path without any upfront cost.",
  },
  {
    icon: Icon.Rocket,
    title: "Quick Project Discussion",
    desc: "Fast-track your ideas with our immediate response and prompt planning sessions.",
  },
  {
    icon: Icon.Cap,
    title: "Career Guidance & Internship Support",
    desc: "Bridge the gap between academics and industry with practical experience.",
  },
  {
    icon: Icon.Headset,
    title: "Dedicated Customer Support",
    desc: "Experience continuous, reliable assistance whenever you need it most.",
  },
];

const FAQS = [
  {
    q: "What IT services do you specialize in?",
    a: "We specialize in web development, mobile app development, software solutions, cloud & DevOps, UI/UX design, and digital marketing & SEO — covering the full lifecycle from planning to launch.",
  },
  {
    q: "How long does a typical system integration take?",
    a: "Depending on the scope and complexity of your existing infrastructure, a standard integration project takes between 4 to 8 weeks from the initial technical consultation to final launch. We ensure to keep your team fully updated at every key milestone.",
  },
  {
    q: "Do you offer internships or placement support?",
    a: "Yes — we run structured internship and placement programs that pair academic learning with real project experience, along with dedicated career guidance for every student.",
  },
  {
    q: "What is included in the free consultation?",
    a: "Our free consultation covers a review of your requirements, a feasibility discussion, and an outline of the recommended approach and rough timeline — no obligation attached.",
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
   FAQ accordion item
------------------------------------------------------------------------- */
function FaqItem({ item, open, onToggle }) {
  const bodyRef = useRef(null);

  return (
    <div className={`faq-item ${open ? "faq-open" : ""}`}>
      <button className="faq-question" onClick={onToggle}>
        <span>{item.q}</span>
        <Icon.Chevron className="faq-chevron icon small" />
      </button>
      <div
        className="faq-answer-wrap"
        style={{ maxHeight: open ? `${bodyRef.current?.scrollHeight ?? 400}px` : "0px" }}
      >
        <p className="faq-answer" ref={bodyRef}>
          {item.a}
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------
   Page
------------------------------------------------------------------------- */
export default function Contact() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState(1);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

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

      {/* ---------------- Hero ---------------- */}
      <section className="hero">
        <div className="hero-inner">
          <Reveal className="hero-copy">
            <h1 className="hero-title">
              Let&rsquo;s Build Your <span className="text-gradient">Future Together</span>
            </h1>
            <p className="hero-sub">
              Contact Vetri IT Systems Pvt Ltd for IT solutions, web development, internships,
              online courses, placements, and business consultation.
            </p>
            <div className="hero-actions">
              <a href="tel:+918438558527" className="btn btn-gradient">
                <Icon.Phone className="icon tiny light" /> Call Now
              </a>
              <a href="#contact-form" className="btn btn-outline">
                <Icon.Mail className="icon tiny" /> Send Enquiry
              </a>
            </div>
          </Reveal>

          <Reveal className="hero-art" delay={150}>
            <div className="hero-art-panel">
              <svg className="hero-illustration" viewBox="0 0 420 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* ambient particles */}
                <circle cx="40" cy="60" r="2.5" fill="#c9b6ff" opacity="0.7" />
                <circle cx="80" cy="30" r="1.8" fill="#ffffff" opacity="0.6" />
                <circle cx="370" cy="80" r="2.2" fill="#c9b6ff" opacity="0.6" />
                <circle cx="390" cy="200" r="2" fill="#ffffff" opacity="0.5" />
                <circle cx="30" cy="300" r="2" fill="#ffffff" opacity="0.5" />

                {/* chair */}
                <path d="M150 380c0-70 26-96 90-96s90 26 90 96" stroke="#4b3f7a" strokeWidth="10" strokeLinecap="round" opacity="0.55" />
                <ellipse cx="240" cy="150" rx="72" ry="90" fill="#2a2350" opacity="0.55" />

                {/* body / blazer */}
                <path d="M175 260c0-38 30-58 65-58s65 20 65 58v70h-130v-70Z" fill="#7c3aed" />
                <path d="M175 260c0-38 30-58 65-58s65 20 65 58" stroke="#5b21b6" strokeWidth="3" opacity="0.4" />
                <rect x="228" y="196" width="16" height="26" rx="6" fill="#e7c9a9" />

                {/* head */}
                <circle cx="236" cy="176" r="30" fill="#f0cfa9" />
                <path d="M206 168c0-24 14-42 34-42s34 14 34 34c0-4-6-8-10-8-6 10-40 12-58 6-2 4 0 6 0 10Z" fill="#3a2b1e" />

                {/* headset */}
                <path d="M204 168a34 34 0 0 1 66 0" stroke="#1e1b3a" strokeWidth="5" fill="none" strokeLinecap="round" />
                <rect x="197" y="164" width="10" height="18" rx="4" fill="#1e1b3a" />
                <rect x="263" y="164" width="10" height="18" rx="4" fill="#1e1b3a" />
                <path d="M204 182c6 6 10 10 20 11" stroke="#1e1b3a" strokeWidth="3" strokeLinecap="round" fill="none" />
                <circle cx="226" cy="195" r="3.5" fill="#1e1b3a" />

                {/* laptop */}
                <g transform="translate(150 268)">
                  <rect x="0" y="0" width="128" height="80" rx="6" fill="#e9e4fb" />
                  <rect x="8" y="8" width="112" height="60" rx="3" fill="#7c3aed" />
                  <path d="M-6 80h140l10 16H-16l10-16Z" fill="#d8d0f7" />
                </g>

                {/* floating UI bubbles */}
                <g className="pulse-bubble">
                  <circle cx="82" cy="120" r="20" fill="#8b2fe0" opacity="0.9" />
                  <path d="M75 118h14M75 123h9" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
                </g>
                <g className="pulse-bubble" style={{ animationDelay: "0.6s" }}>
                  <rect x="330" y="80" width="42" height="30" rx="8" fill="#ec1e9c" opacity="0.9" />
                  <path d="M337 90h28M337 97h18" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
                </g>
                <g className="pulse-bubble" style={{ animationDelay: "1.1s" }}>
                  <rect x="70" y="220" width="70" height="34" rx="10" fill="#fff" opacity="0.95" />
                  <text x="105" y="242" textAnchor="middle" fontSize="14" fontWeight="700" fill="#7c3aed">
                    hello
                  </text>
                </g>
                <g className="pulse-bubble" style={{ animationDelay: "1.6s" }}>
                  <circle cx="340" cy="240" r="18" fill="#ffffff" opacity="0.9" />
                  <circle cx="340" cy="240" r="10" fill="none" stroke="#7c3aed" strokeWidth="2" />
                  <path d="M340 234v6l4 3" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" />
                </g>
                <g className="pulse-bubble" style={{ animationDelay: "2s" }}>
                  <rect x="20" y="180" width="34" height="26" rx="7" fill="#ffffff" opacity="0.85" />
                  <path d="M27 190h20M27 195h13" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" />
                </g>
              </svg>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Info cards ---------------- */}
      <section className="section info-section">
        <div className="grid grid-4">
          {INFO_CARDS.map((c, i) => (
            <Reveal key={c.title} delay={i * 90} className="card info-card">
              <div className="icon-badge solid round">
                <c.icon className="icon light" />
              </div>
              <h3>{c.title}</h3>
              {c.lines.map((l) => (
                <p key={l}>{l}</p>
              ))}
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- Contact form ---------------- */}
      <section className="section" id="contact-form">
        <Reveal className="form-card">
          <h2 className="form-title text-gradient">Send us a message</h2>
          <p className="form-sub">Fill out the form below and our team will get back to you within 24 hours.</p>

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="field">
                <label htmlFor="firstName">First Name</label>
                <input
                  id="firstName"
                  name="firstName"
                  placeholder="e.g. Jane"
                  value={form.firstName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="lastName">Last Name</label>
                <input
                  id="lastName"
                  name="lastName"
                  placeholder="e.g. Doe"
                  value={form.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                name="email"
                className="field-highlight"
                placeholder="jane@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="How can we help you?"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-gradient submit-btn">
              {sent ? "Message Sent ✓" : "Send Message"}
            </button>
          </form>
        </Reveal>
      </section>

      {/* ---------------- Why Contact Vetri ---------------- */}
      <section className="section">
        <Reveal as="div" className="section-head">
          <h2>Why Contact Vetri?</h2>
          <p>
            We provide industry-leading IT solutions and education designed to empower your
            business and career.
          </p>
        </Reveal>

        <div className="grid grid-4">
          {WHY_CARDS.map((c, i) => (
            <Reveal key={c.title} delay={i * 90} className="card why-card">
              <div className="icon-badge mint">
                <c.icon className="icon mint-icon" />
              </div>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section className="section faq-section">
        <Reveal as="div" className="section-head">
          <h2>Frequently Asked Questions</h2>
        </Reveal>

        <div className="faq-list">
          {FAQS.map((item, i) => (
            <Reveal key={item.q} delay={i * 80}>
              <FaqItem
                item={item}
                open={openFaq === i}
                onToggle={() => setOpenFaq((cur) => (cur === i ? -1 : i))}
              />
            </Reveal>
          ))}
        </div>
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