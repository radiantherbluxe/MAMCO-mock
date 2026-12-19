import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  COMPANY,
  MARQUEE_ITEMS,
  STATS,
  DIVISIONS,
  MEP_SERVICES,
  REPRESENTATIVE_PROJECTS,
  SUPPLIERS,
  STANDARDS,
  FAQS,
} from "../data/mamcoData";
import {
  ActionButton,
  Label,
  SplitHeading,
  Pic,
  ScrollStatement,
  EASE,
} from "../components/Primitives";

function FlowRail() {
  const railRef = useRef(null);
  const trackRef = useRef(null);
  const stateRef = useRef({
    x: 0,
    vel: -0.45,
    paused: false,
    dragging: false,
    startX: 0,
    lastX: 0,
    moved: false,
  });

  useEffect(() => {
    let raf;
    const step = () => {
      const s = stateRef.current;
      const track = trackRef.current;
      if (track) {
        const half = track.scrollWidth / 2;
        if (!s.dragging) {
          if (s.paused) {
            // Decelerate smoothly to a stop when hovered or touched
            s.vel *= 0.85;
            if (Math.abs(s.vel) < 0.01) s.vel = 0;
            s.x += s.vel;
          } else {
            s.x += s.vel;
            s.vel += (-0.45 - s.vel) * 0.04;
          }
        }
        if (half > 0) {
          if (s.x <= -half) s.x += half;
          if (s.x > 0) s.x -= half;
        }
        track.style.transform = `translate3d(${s.x}px, 0, 0)`;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onPointerDown = (e) => {
    const s = stateRef.current;
    s.dragging = true;
    s.paused = true;
    s.startX = e.clientX;
    s.lastX = e.clientX;
    s.moved = false;
  };

  const onPointerMove = (e) => {
    const s = stateRef.current;
    if (!s.dragging) return;
    const dx = e.clientX - s.lastX;
    if (Math.abs(e.clientX - s.startX) > 6) s.moved = true;
    s.x += dx;
    s.vel = dx * 0.6;
    s.lastX = e.clientX;
  };

  const onPointerUp = (e) => {
    const s = stateRef.current;
    s.dragging = false;
    // Resume only when pointer is not hovering (e.g. touch release)
    if (e.pointerType === "touch") {
      s.paused = false;
    }
  };

  const onWheel = (e) => {
    // Support custom horizontal side scrolling (trackpad deltaX or Shift+wheel)
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
    if (delta !== 0) {
      e.preventDefault();
      stateRef.current.x -= delta;
      stateRef.current.vel = -delta * 0.2;
    }
  };

  const items = [...DIVISIONS, ...DIVISIONS];

  return (
    <div
      ref={railRef}
      className="flow"
      onMouseEnter={() => {
        stateRef.current.paused = true;
      }}
      onMouseLeave={() => {
        stateRef.current.dragging = false;
        stateRef.current.paused = false;
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onWheel={onWheel}
    >
      <div ref={trackRef} className="flow-track">
        {items.map((d, i) => {
          const stagger = i % 3 === 1 ? "c1" : i % 3 === 2 ? "c2" : "";
          return (
            <Link
              key={`${d.id}-${i}`}
              to={`/services#${d.id}`}
              className={`flow-card ${stagger}`}
              onClick={(e) => {
                if (stateRef.current.moved) e.preventDefault();
              }}
            >
              <div className="flow-pic">
                <img src={d.image} alt={d.title} draggable={false} />
              </div>
              <div className="flow-meta mono">
                {d.num} · {d.short}
              </div>
              <div className="showcase-t">{d.title}</div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function WhatWeDoRows() {
  const listRef = useRef(null);
  const [centerIdx, setCenterIdx] = useState(0);
  const [hoverIdx, setHoverIdx] = useState(null);
  const [touchIdx, setTouchIdx] = useState(null);

  useEffect(() => {
    const updateCenter = () => {
      const list = listRef.current;
      if (!list) return;
      const items = Array.from(list.children);
      const vpCenter = window.innerHeight / 2;
      let bestIdx = null;
      let bestDist = Infinity;

      items.forEach((el, idx) => {
        const rect = el.getBoundingClientRect();
        // Activate when the row enters the center band of the viewport; revert outside it
        if (rect.bottom > window.innerHeight * 0.22 && rect.top < window.innerHeight * 0.78) {
          const elCenter = rect.top + rect.height / 2;
          const dist = Math.abs(elCenter - vpCenter);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = idx;
          }
        }
      });

      setCenterIdx(bestIdx);
    };

    const onScroll = () => {
      setTouchIdx(null);
      updateCenter();
    };

    updateCenter();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateCenter, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateCenter);
    };
  }, []);

  const activeIdx = hoverIdx !== null ? hoverIdx : touchIdx !== null ? touchIdx : centerIdx;

  return (
    <ul
      ref={listRef}
      className={`rows ${activeIdx !== null ? "has-active" : ""}`}
      onMouseLeave={() => setHoverIdx(null)}
    >
      {DIVISIONS.map((d, idx) => {
        const isActive = activeIdx === idx;
        return (
          <li
            key={d.id}
            className={isActive ? "is-active" : ""}
            onMouseEnter={() => setHoverIdx(idx)}
            onTouchStart={() => setTouchIdx(idx)}
            onClick={() => setTouchIdx((prev) => (prev === idx ? null : idx))}
          >
            <div className="row" tabIndex={0} role="button" aria-expanded={isActive}>
              <div className="row-bg" aria-hidden="true">
                <img src={d.image} alt="" />
              </div>
              <div className="row-label mono">
                {d.num} · {d.short}
              </div>
              <div className="row-title">{d.title}</div>
              <p className="row-blurb">{d.blurb}</p>
              <div className="tags">
                {d.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0);
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImgY = useTransform(heroScroll, [0, 1], ["0%", "18%"]);
  const heroImgScale = useTransform(heroScroll, [0, 1], [1.05, 1.2]);
  const heroCopyOpacity = useTransform(heroScroll, [0, 0.7], [1, 0]);
  const heroTitleY = useTransform(heroScroll, [0, 1], [0, -140]);
  const heroTitleTrack = useTransform(heroScroll, [0, 0.8], ["-0.055em", "0.015em"]);

  return (
    <div className="home-page">
      {/* Hero */}
      <section ref={heroRef} className="hero">
        <motion.div className="hero-media" style={{ y: heroImgY, scale: heroImgScale }}>
          <motion.img
            src="/images/hero-hvac.jpg"
            alt="MAMCO Air industrial and commercial HVAC installation in Al-Khobar"
            initial={{ scale: 1.25 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.2, ease: EASE }}
            fetchPriority="high"
          />
        </motion.div>
        <div className="hero-shade" />

        <motion.div className="hero-copy" style={{ opacity: heroCopyOpacity }}>
          <motion.div
            className="hero-title-wrap"
            style={{ y: heroTitleY, letterSpacing: heroTitleTrack }}
          >
            <SplitHeading
              as="h1"
              className="hero-title"
              text={["Arabian climate", "experts in HVAC", "engineering."]}
            />
          </motion.div>

          <div className="hero-foot">
            <p className="hero-meta mono">
              © Since {COMPANY.founded}
              <br />
              {COMPANY.city}
            </p>
            <ActionButton href={COMPANY.phoneHref} variant="light">
              Call {COMPANY.phone}
            </ActionButton>
          </div>
        </motion.div>
      </section>

      {/* Marquee */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="marquee-item">
              {item}
              <span className="marquee-sep" />
            </span>
          ))}
        </div>
      </div>

      {/* Intro + Spec + Scroll Statement + Stats */}
      <section className="section">
        <div className="wrap">
          <div className="intro-grid">
            <div className="spec">
              <Label>Overview</Label>
              <dl style={{ marginTop: 20 }}>
                <div>
                  <dt className="mono">Founded</dt>
                  <dd>{COMPANY.founded}</dd>
                </div>
                <div>
                  <dt className="mono">Based in</dt>
                  <dd>{COMPANY.city}</dd>
                </div>
                <div>
                  <dt className="mono">Standards</dt>
                  <dd>ASHRAE · SMACNA · NFPA · ISO</dd>
                </div>
                <div>
                  <dt className="mono">Solutions</dt>
                  <dd>Integrated MEP, Fit-Out &amp; Trading</dd>
                </div>
              </dl>
            </div>

            <div>
              <ScrollStatement text="Since 2000, MAMCO AIR Establishment has engineered, fabricated, and maintained integrated MEP, HVAC, fire protection, electrical, plumbing, low-current, and fit-out systems across Saudi Arabia." />

              <div className="stats">
                {STATS.map((st, i) => (
                  <div key={i} className="stat">
                    <div className="stat-n">{st.num}</div>
                    <p className="stat-l">{st.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Grid: Who we serve & Major Suppliers */}
      <section className="section trust">
        <div className="wrap">
          <div className="trust-grid">
            <div>
              <Label>Portfolio &amp; partners</Label>
              <p className="trust-note" style={{ marginTop: 18 }}>
                Delivering industrial, commercial, hospitality, and institutional MEP developments across the Kingdom.
              </p>
            </div>

            <div>
              <div className="col-h mono">Representative projects</div>
              <ul className="plain">
                {REPRESENTATIVE_PROJECTS.slice(0, 6).map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>

            <div>
              <div className="col-h mono">Major equipment suppliers</div>
              <ul className="plain">
                {SUPPLIERS.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Showcase Flow Rail */}
      <section className="showcase">
        <div className="wrap">
          <div className="showcase-head">
            <SplitHeading as="h2" className="display display-sm" text="Our divisions" />
            <span className="count mono">(05)</span>
            <span className="showcase-hint mono">Scroll sideways, drag, or hover to pause</span>
          </div>
        </div>
        <FlowRail />
      </section>

      {/* Dark Interactive Rows */}
      <section className="dark">
        <div className="wrap">
          <div className="dark-head">
            <Label>What we do</Label>
            <span className="dark-sub mono">Five core groups, seven MEP disciplines</span>
          </div>

          <WhatWeDoRows />
        </div>
      </section>

      {/* Leadership: Founder & CEO */}
      <section className="section">
        <div className="wrap">
          <div className="founder-label mono" style={{ marginBottom: 40 }}>
            <span>Leadership</span>
            <span>Since {COMPANY.founded}</span>
          </div>

          <div className="leadership-grid">
            {/* Founder & Chairman */}
            <div className="leadership-col">
              <motion.div
                className="leadership-portrait"
                initial={{ opacity: 0, y: 32, clipPath: "inset(10% 0 0 0)" }}
                whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.85, ease: EASE }}
              >
                <Pic
                  src={COMPANY.president.photo}
                  alt={COMPANY.president.name}
                  aspect="4 / 5"
                />
              </motion.div>

              <h3 className="leadership-name">{COMPANY.president.name}</h3>
              <span className="leadership-role mono">{COMPANY.president.title}</span>

              <p className="founder-lead">
                <strong>You are always welcome.</strong> {COMPANY.president.greeting}
              </p>
              <p className="founder-muted">{COMPANY.president.commitment}</p>
            </div>

            {/* CEO */}
            <div className="leadership-col">
              <motion.div
                className="leadership-portrait"
                initial={{ opacity: 0, y: 40, clipPath: "inset(14% 0 0 0)" }}
                whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.9, delay: 0.14, ease: EASE }}
              >
                <Pic
                  src={COMPANY.ceo.photo}
                  alt={COMPANY.ceo.name}
                  aspect="4 / 5"
                />
              </motion.div>

              <h3 className="leadership-name">{COMPANY.ceo.name}</h3>
              <span className="leadership-role mono">{COMPANY.ceo.title}</span>

              <p className="founder-lead">{COMPANY.ceo.note}</p>

              <div style={{ marginTop: 28 }}>
                <ActionButton to="/about-us" variant="ghost-dark">
                  Read our story
                </ActionButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Offering / Quality & Standards */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="offer-grid">
            <div>
              <Label>Our offering</Label>
              <SplitHeading
                as="h2"
                className="display display-sm"
                text={["Built for Arabian", "climate reliability."]}
              />
              <p className="offer-p">
                Our firm Quality Control Program covers regular and specific inspection and test plans across every stage of HVAC and MEP work—from manufacturing and fabrication to installation, air balancing, and commissioning.
              </p>
              <ul className="check">
                {STANDARDS.map((s) => (
                  <li key={s}>
                    <i aria-hidden="true" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
              <ActionButton to="/contact-us" variant="dark">
                Request a quote
              </ActionButton>
            </div>

            <Pic
              src="/images/hvac-ductwork.jpg"
              alt="MAMCO AIR Establishment HVAC ductwork and mechanical engineering"
              aspect="4 / 5"
            />
          </div>
        </div>
      </section>

      {/* Field Projects & MEP Contracting */}
      <section className="section" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="wrap">
          <div className="why-grid">
            <div>
              <Label>Field projects &amp; MEP</Label>
              <SplitHeading
                as="h2"
                className="display display-sm"
                text={["Complete field", "disciplines."]}
              />
              <p className="offer-p">
                Integrated execution across HVAC, Fire Protection, Plumbing, Electrical &amp; Low Current, Gypsum Fit Out, DDC/BMS Automation, and Equipment Trading—from supply and installation to annual preventive maintenance.
              </p>
              <ActionButton to="/services#mep" variant="ghost-dark">
                Explore field projects
              </ActionButton>
            </div>

            <div>
              <ul className="plain">
                {MEP_SERVICES.map((m) => (
                  <li key={m.name} className="mep-row">
                    <div className="mep-title">
                      <span className="mono" style={{ color: "var(--mute)" }}>
                        {m.num}
                      </span>
                      <span style={{ fontSize: "clamp(17px, 1.35vw, 21px)" }}>{m.name}</span>
                    </div>
                    <div className="tags">
                      {m.scope.map((s) => (
                        <span key={s} className="tag">
                          {s}
                        </span>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="section" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="wrap">
          <div className="faq-grid">
            <div>
              <Label>FAQ</Label>
              <SplitHeading as="h2" className="display display-sm" text="Common questions." />
            </div>

            <div>
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className={`acc-item ${isOpen ? "is-open" : ""}`}>
                    <button
                      type="button"
                      className="acc-q"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span className="acc-n mono">0{idx + 1}</span>
                      <span className="acc-t">{item.q}</span>
                      <span className="acc-plus" aria-hidden="true" />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: EASE }}
                          style={{ overflow: "hidden" }}
                        >
                          <p className="acc-a">{item.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
