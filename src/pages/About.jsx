import React, { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import {
  COMPANY,
  TIMELINE,
  CORE_VALUES,
  EXECUTION_STAGES,
  REPRESENTATIVE_PROJECTS,
  CLIENTS,
  SUPPLIERS,
} from "../data/mamcoData";
import { ActionButton, Label, SplitHeading, Pic, EASE } from "../components/Primitives";

export default function About() {
  const tlRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: tlRef,
    offset: ["start 70%", "end 70%"],
  });

  return (
    <>
      <section className="page-hero has-bg">
        <div className="hero-media">
          <img
            src="/images/about-hero.jpg"
            alt="MAMCO AIR Establishment corporate headquarters in Al Khobar"
          />
        </div>
        <div className="hero-shade" />
        <div className="wrap">
          <Label>About us</Label>
          <SplitHeading
            as="h1"
            className="display page-title"
            text={["Integrated MEP", "since 2000."]}
          />
          <p className="page-lead">
            {COMPANY.legalName} is an integrated Mechanical, Electrical, and Plumbing (MEP) general contracting company in Al Khobar, KSA—delivering engineering, fabrication, installation, commissioning, fit-out, and lifecycle maintenance.
          </p>
        </div>
      </section>

      {/* Story + Facts + President Portrait */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="story-grid">
            <div>
              <p className="story-lead">
                Over two decades of integrated MEP engineering, fabrication, and contracting run from our Al Khobar headquarters and Sinayiat Alfawaziya workshop.
              </p>

              <div className="facts" style={{ marginTop: 40 }}>
                <div>
                  <dt className="mono">Founded</dt>
                  <dd>{COMPANY.founded}</dd>
                </div>
                <div>
                  <dt className="mono">Founder &amp; Chairman</dt>
                  <dd>{COMPANY.president.name}</dd>
                </div>
                <div>
                  <dt className="mono">CEO</dt>
                  <dd>{COMPANY.ceo.name}</dd>
                </div>
                <div>
                  <dt className="mono">Head Office</dt>
                  <dd>{COMPANY.address}</dd>
                </div>
                <div>
                  <dt className="mono">Workshop</dt>
                  <dd>{COMPANY.workshopAddress}</dd>
                </div>
                <div>
                  <dt className="mono">Standards</dt>
                  <dd>ASHRAE · SMACNA · NFPA · SBC 801 · ISO</dd>
                </div>
              </div>

              <div className="story-founder">
                <ActionButton to="/services" variant="dark">
                  View all services
                </ActionButton>
              </div>
            </div>

            <div className="leadership-row" style={{ marginBottom: 0, justifySelf: "end" }}>
              <motion.figure
                className="leadership-card"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.85, ease: EASE }}
              >
                <Pic
                  src={COMPANY.president.photo}
                  alt={COMPANY.president.name}
                  aspect="4 / 5"
                />
                <figcaption className="founder-cap">
                  <span style={{ color: "var(--ink)", fontSize: 15 }}>
                    {COMPANY.president.name}
                  </span>
                  <span className="mono" style={{ fontSize: 11 }}>
                    {COMPANY.president.title}
                  </span>
                </figcaption>
              </motion.figure>

              <motion.figure
                className="leadership-card"
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.9, delay: 0.14, ease: EASE }}
              >
                <Pic
                  src={COMPANY.ceo.photo}
                  alt={COMPANY.ceo.name}
                  aspect="4 / 5"
                />
                <figcaption className="founder-cap">
                  <span style={{ color: "var(--ink)", fontSize: 15 }}>
                    {COMPANY.ceo.name}
                  </span>
                  <span className="mono" style={{ fontSize: 11 }}>
                    {COMPANY.ceo.title}
                  </span>
                </figcaption>
              </motion.figure>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky History Timeline */}
      <section className="section history">
        <div className="wrap">
          <div className="history-grid">
            <div className="history-head">
              <Label>Company history</Label>
              <SplitHeading
                as="h2"
                className="display display-sm"
                text={["Built on quality", "and trust."]}
              />
              <p className="history-since mono">
                Serving Saudi Arabia since {COMPANY.founded}
              </p>
            </div>

            <div ref={tlRef} className="timeline">
              <motion.div className="timeline-line" style={{ scaleY: scrollYProgress }} />
              {TIMELINE.map((item, idx) => (
                <div key={idx} className="tl-item">
                  <span className="tl-dot" aria-hidden="true" />
                  <div className="tl-n" aria-hidden="true">
                    0{idx + 1}
                  </div>
                  <div className="tl-when mono">{item.when}</div>
                  <h3 className="tl-title">{item.title}</h3>
                  <p className="tl-text">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Core Values */}
      <section className="section">
        <div className="wrap">
          <div className="vision-grid">
            <div>
              <Label>Vision, mission &amp; values</Label>
              <p className="vision-kicker mono" style={{ marginTop: 18 }}>
                {COMPANY.president.name}
              </p>
            </div>

            <div>
              <h2 className="vision-title">
                To become a leading MEP general contracting company across Saudi Arabia and the Middle East—recognized for engineering excellence, innovation, and reliable delivery.
              </h2>
              <p className="offer-p">
                Our mission is to deliver world-class Mechanical, Electrical, and Plumbing solutions through advanced technology and skilled engineering teams—tailored to every project while upholding the highest standards of quality, safety, and environmental responsibility.
              </p>

              <div className="split" style={{ marginTop: 40, alignItems: "start" }}>
                <div>
                  <div className="col-h mono">Core values</div>
                  <ul className="plain">
                    {CORE_VALUES.map((v) => (
                      <li key={v.title}>
                        <strong style={{ fontWeight: 400 }}>{v.title}:</strong>{" "}
                        <span style={{ color: "var(--soft)" }}>{v.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="col-h mono">Representative projects</div>
                  <ul className="plain">
                    {REPRESENTATIVE_PROJECTS.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Project Execution & HSE Steps */}
      <section className="dark">
        <div className="wrap">
          <div className="dark-head">
            <Label>Project execution &amp; HSE</Label>
            <span className="dark-sub mono">ASHRAE · SMACNA · NFPA · ISO 9000</span>
          </div>

          <div className="steps">
            {EXECUTION_STAGES.map((st) => (
              <div key={st.num} className="step">
                <span className="step-n">{st.num}</span>
                <h3 className="step-t">{st.title}</h3>
                <p className="step-d">{st.desc}</p>
              </div>
            ))}
          </div>

          <div className="steps-note mono">
            Clients: {CLIENTS.join(" · ")} — Equipment partners: {SUPPLIERS.join(" · ")}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-line">
        <div className="wrap">
          <div className="cta-row">
            <SplitHeading
              as="h2"
              className="display display-sm"
              text="Ready to start a project?"
            />
            <div className="cta-btns">
              <ActionButton to="/contact-us" variant="dark">
                Contact us
              </ActionButton>
              <ActionButton href={`mailto:${COMPANY.email}`} variant="ghost-dark">
                Email {COMPANY.email}
              </ActionButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
