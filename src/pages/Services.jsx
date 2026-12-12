import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { COMPANY, DIVISIONS, MEP_SERVICES, STANDARDS } from "../data/mamcoData";
import { ActionButton, Label, SplitHeading, Pic } from "../components/Primitives";

export default function Services() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 120);
      }
    }
  }, [hash]);

  return (
    <>
      <section className="page-hero has-bg">
        <div className="hero-media">
          <img
            src="/images/services-hero.jpg"
            alt="MAMCO AIR MEP mechanical plant room with HVAC chillers, fire protection piping, and electrical conduits"
          />
        </div>
        <div className="hero-shade" />
        <div className="wrap">
          <Label>Services</Label>
          <SplitHeading
            as="h1"
            className="display page-title"
            text={["Seven MEP & field", "disciplines."]}
          />
          <p className="page-lead">
            From HVAC, Fire Protection, and Plumbing to Electrical, Low Current/BMS, Gypsum Fit-Out, Engineering Design &amp; BIM, and Equipment Trading.
          </p>
        </div>
      </section>

      {DIVISIONS.map((d, idx) => (
        <section
          key={d.id}
          id={d.id}
          className={`section svc ${idx % 2 === 1 ? "svc-rev" : ""}`}
        >
          <div className="wrap">
            <div className="svc-grid">
              <Pic src={d.image} alt={d.title} aspect="4 / 5" />

              <div className="svc-body">
                <div className="svc-num mono">
                  {d.num} · {d.short}
                </div>
                <SplitHeading as="h2" className="display display-sm" text={d.title} />
                <p className="offer-p">{d.blurb}</p>

                <div className="tags">
                  {d.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="facts facts-lg" style={{ marginBottom: 32 }}>
                  {d.facts.map((f) => (
                    <div key={f.k}>
                      <dt className="mono">{f.k}</dt>
                      <dd>{f.v}</dd>
                    </div>
                  ))}
                </div>

                <div style={{ marginBottom: 32 }}>
                  <div className="col-h mono">Scope &amp; capabilities</div>
                  <ul className="plain">
                    {d.details.map((item) => (
                      <li key={item.name}>
                        <strong style={{ fontWeight: 400 }}>{item.name}:</strong>{" "}
                        <span style={{ color: "var(--soft)" }}>{item.desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ActionButton to="/contact-us" variant="dark">
                  Enquire about this service
                </ActionButton>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* 06 · Field Projects & MEP */}
      <section id="mep" className="section svc svc-rev">
        <div className="wrap">
          <div className="svc-grid">
            <Pic
              src="/images/fire-protection.jpg"
              alt="MAMCO AIR Field Projects & MEP — HVAC, Fire Protection, Plumbing, Electrical, Fit Out, BMS & Trading"
              aspect="4 / 5"
            />

            <div className="svc-body">
              <div className="svc-num mono">06 · Field Projects &amp; MEP</div>
              <SplitHeading as="h2" className="display display-sm" text="Field Projects &amp; MEP" />
              <p className="offer-p">
                Turnkey residential, commercial, and industrial execution across seven core disciplines—covering equipment trading, supply, installation, commissioning, and annual preventive maintenance.
              </p>

              <div className="tags">
                <span className="tag">HVAC</span>
                <span className="tag">Fire Protection</span>
                <span className="tag">Plumbing</span>
                <span className="tag">Electrical / Low Current</span>
                <span className="tag">Gypsum / Fit Out</span>
                <span className="tag">DDC / BMS</span>
                <span className="tag">Trading</span>
              </div>

              <div style={{ marginBottom: 32 }}>
                <div className="col-h mono">Included project disciplines</div>
                <ul className="plain">
                  {MEP_SERVICES.map((m) => (
                    <li key={m.name} style={{ padding: "14px 0" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
                        <strong style={{ fontWeight: 400 }}>
                          {m.num} · {m.name}
                        </strong>
                        <span className="mono" style={{ color: "var(--mute)", fontSize: 12 }}>
                          {m.scope.join(" · ")}
                        </span>
                      </div>
                      <p style={{ color: "var(--soft)", marginTop: 6, fontSize: 15 }}>{m.desc}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <ActionButton to="/contact-us" variant="dark">
                Enquire about MEP services
              </ActionButton>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose MAMCO */}
      <section className="section" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="wrap">
          <div className="why-grid">
            <div>
              <Label>Why choose MAMCO Air</Label>
              <SplitHeading
                as="h2"
                className="display display-sm"
                text={["Standards-driven", "execution."]}
              />
            </div>

            <div>
              <ul className="plain">
                {STANDARDS.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <div style={{ marginTop: 32 }}>
                <ActionButton to="/contact-us" variant="dark">
                  Get a quote
                </ActionButton>
              </div>
            </div>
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
              text="Need urgent HVAC support?"
            />
            <div className="cta-btns">
              <ActionButton href={COMPANY.phoneHref} variant="dark">
                Call {COMPANY.phone}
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
