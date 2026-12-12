import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { COMPANY, DIVISIONS } from "../data/mamcoData";
import { ActionButton, EASE } from "./Primitives";

export function Preloader({ onDone }) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let frame;
    const start = performance.now();
    const duration = 1250;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setPct(Math.round(eased * 100));
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(onDone, 220);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onDone]);

  const letters = "MAMCO".split("");

  return (
    <motion.div
      className="preloader"
      initial={{ y: 0 }}
      exit={{ y: "-100%", transition: { duration: 0.9, ease: EASE } }}
      aria-hidden="true"
    >
      <div className="preloader-top mono">
        <span>{COMPANY.legalName}</span>
        <span>{COMPANY.city}</span>
      </div>

      <div className="preloader-mid">
        <div className="pl-badge">
          <img src="/logo/favicon.png" alt="MAMCO emblem" />
        </div>
        <div className="preloader-logo">
          {letters.map((ch, i) => (
            <span key={i} className="pl-mask">
              <motion.span
                className="pl-letter"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.75, delay: i * 0.06, ease: EASE }}
              >
                {ch}
              </motion.span>
            </span>
          ))}
        </div>
        <div className="preloader-since mono">Serving since {COMPANY.founded}</div>
      </div>

      <div className="preloader-bot">
        <div className="preloader-n">{String(pct).padStart(2, "0")}</div>
        <div className="preloader-bar">
          <i style={{ transform: `scaleX(${pct / 100})` }} />
        </div>
        <div className="preloader-state mono">{pct < 100 ? "Loading" : "Ready"}</div>
      </div>
    </motion.div>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  return <motion.div className="progress" style={{ scaleX }} />;
}

export function PageWipe({ routeKey }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={routeKey}
        className="wipe"
        initial={{ y: "0%" }}
        animate={{ y: "-100%", transition: { duration: 0.75, ease: EASE } }}
        exit={{ y: "0%", transition: { duration: 0.4, ease: EASE } }}
      >
        <span className="wipe-label">MAMCO</span>
      </motion.div>
    </AnimatePresence>
  );
}

export function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 60);
      if (y > 260 && y > lastY + 8) {
        setHidden(true);
      } else if (y < lastY - 8 || y < 120) {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about-us", label: "About us" },
    { to: "/services", label: "Services" },
    { to: "/contact-us", label: "Contact us" },
  ];

  const navClasses = [
    "nav",
    solid ? "is-solid" : "",
    hidden && !menuOpen ? "is-hidden" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <a href="#main" className="skip mono">
        Skip to content
      </a>

      <header className={navClasses}>
        <Link
          to="/"
          className="nav-logo"
          onClick={() => {
            if (pathname === "/") {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        >
          <span className="emblem">
            <img src="/logo/favicon.png" alt="MAMCO" />
          </span>
          <span>MAMCO Air</span>
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`nav-link ${pathname === l.to ? "is-active" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <a href={COMPANY.phoneHref} className="nav-call mono">
          {COMPANY.phone}
        </a>

        <button
          type="button"
          className={`nav-burger ${menuOpen ? "is-open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <i />
          <i />
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="menu"
            initial={{ opacity: 0, y: "-4%" }}
            animate={{ opacity: 1, y: "0%" }}
            exit={{ opacity: 0, y: "-4%" }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <nav aria-label="Mobile navigation">
              <ul>
                {navLinks.map((l, idx) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="menu-link"
                      onClick={() => setMenuOpen(false)}
                    >
                      <span className="mono">0{idx + 1}</span>
                      <span>{l.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="menu-foot mono">
              <span>{COMPANY.city}</span>
              <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  const letters = "MAMCO".split("");

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-eyebrow mono">Start a conversation</div>
        <h2 className="footer-title">Let’s talk.</h2>

        <div className="footer-btns">
          <ActionButton to="/contact-us" variant="light">
            Start a conversation
          </ActionButton>
          <ActionButton href={COMPANY.phoneHref} variant="ghost">
            Call {COMPANY.phone}
          </ActionButton>
        </div>

        <div className="footer-grid">
          <div>
            <div className="footer-h mono">Head Office &amp; Workshop</div>
            <address>
              {COMPANY.address}
              <br />
              <span className="footer-small" style={{ display: "block", marginTop: 10 }}>
                Workshop: {COMPANY.workshopAddress}
              </span>
            </address>
            <p className="footer-small mono">{COMPANY.hours}</p>
          </div>

          <div>
            <div className="footer-h mono">Services</div>
            <ul>
              {DIVISIONS.map((d) => (
                <li key={d.id}>
                  <Link to={`/services#${d.id}`}>{d.title}</Link>
                </li>
              ))}
              <li>
                <Link to="/services#mep">Field Projects &amp; MEP</Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-h mono">Company</div>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about-us">About us</Link>
              </li>
              <li>
                <Link to="/services">Services</Link>
              </li>
              <li>
                <Link to="/contact-us">Contact us</Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-h mono">Contact</div>
            <ul>
              <li>
                <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
              </li>
              <li>
                <a href={COMPANY.mobileHref}>{COMPANY.mobile}</a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.controlsEmail}`}>{COMPANY.controlsEmail}</a>
              </li>
              <li>
                <a href={COMPANY.workshopPhoneHref}>{COMPANY.workshopPhone} (Workshop)</a>
              </li>
              <li style={{ marginTop: 14 }} className="footer-h mono">
                Social
              </li>
              <li>
                <a href={COMPANY.social.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
              <li>
                <a href={COMPANY.social.twitter} target="_blank" rel="noopener noreferrer">
                  X (Twitter)
                </a>
              </li>
              <li>
                <a href={COMPANY.social.android} target="_blank" rel="noopener noreferrer">
                  Android App
                </a>
              </li>
              <li>
                <a href={COMPANY.social.apple} target="_blank" rel="noopener noreferrer">
                  iOS App
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-word" aria-hidden="true">
          {letters.map((l, i) => (
            <span key={i} className="hl">
              {l}
            </span>
          ))}
          <sup>®</sup>
        </div>

        <div className="footer-base mono">
          <span>
            © {new Date().getFullYear()} {COMPANY.legalName}
          </span>
          <span className="footer-dev">
            Developed by{" "}
            <a href="https://mnovate.in" target="_blank" rel="noopener noreferrer">
              MNOVATE
            </a>
          </span>
          <span>
            {COMPANY.city} · Since {COMPANY.founded}
          </span>
        </div>
      </div>
    </footer>
  );
}

export function ScrollToTopFab() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fab"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          <button
            type="button"
            className="fab-top"
            aria-label="Back to top"
            title="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M8 13V3M8 3L3.5 7.5M8 3L12.5 7.5"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
