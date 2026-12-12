import React, { useState } from "react";
import { COMPANY, DIVISIONS } from "../data/mamcoData";
import { ActionButton, Label, SplitHeading } from "../components/Primitives";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="page-hero has-bg">
        <div className="hero-media">
          <img
            src="/images/contact-hero.jpg"
            alt="MAMCO AIR Establishment architectural office and engineering reception"
          />
        </div>
        <div className="hero-shade" />
        <div className="wrap">
          <Label>Contact us</Label>
          <SplitHeading
            as="h1"
            className="display page-title"
            text={["Start a", "conversation."]}
          />
          <p className="page-lead">
            Reach our Al-Khobar head office or Sinayiat Alfawaziya workshop for HVAC design, project tenders, duct fabrication, or Annual Maintenance Contracts.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="contact-grid">
            <div>
              <Label>Our offices</Label>
              <div className="facts facts-lg" style={{ marginTop: 24 }}>
                <div>
                  <dt className="mono">Head Office</dt>
                  <dd>{COMPANY.address}</dd>
                </div>
                <div>
                  <dt className="mono">Phone</dt>
                  <dd>
                    <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
                    <br />
                    <a href={COMPANY.mobileHref} style={{ color: "var(--mute)" }}>
                      {COMPANY.mobile}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="mono">Email</dt>
                  <dd>
                    <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                    <br />
                    <a href={`mailto:${COMPANY.controlsEmail}`} style={{ color: "var(--mute)" }}>
                      {COMPANY.controlsEmail}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="mono">Workshop</dt>
                  <dd>
                    {COMPANY.workshopAddress}
                    <br />
                    <a href={COMPANY.workshopPhoneHref} style={{ color: "var(--mute)" }}>
                      {COMPANY.workshopPhone}
                    </a>{" "}
                    ·{" "}
                    <a href={`mailto:${COMPANY.workshopEmail}`} style={{ color: "var(--mute)" }}>
                      {COMPANY.workshopEmail}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="mono">Working hours</dt>
                  <dd>
                    {COMPANY.hours}
                    <br />
                    <span style={{ color: "var(--mute)" }}>{COMPANY.closedDay}</span>
                  </dd>
                </div>
              </div>

              <div className="contact-btns">
                <ActionButton href={COMPANY.phoneHref} variant="dark">
                  Call now
                </ActionButton>
                <ActionButton href={`mailto:${COMPANY.email}`} variant="ghost-dark">
                  Email us
                </ActionButton>
              </div>
            </div>

            <div>
              {submitted ? (
                <div className="form-success" tabIndex={-1}>
                  <Label>Enquiry received</Label>
                  <h3>Thank you for your enquiry.</h3>
                  <p>
                    Our engineering desk in Al-Khobar has received your request for{" "}
                    {form.service || "HVAC services"} and will respond shortly. For urgent
                    support, call {COMPANY.phone}.
                  </p>
                  <ActionButton
                    variant="dark"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: "",
                        phone: "",
                        email: "",
                        company: "",
                        service: "",
                        message: "",
                      });
                    }}
                  >
                    Send another enquiry
                  </ActionButton>
                </div>
              ) : (
                <form className="form" onSubmit={handleSubmit}>
                  <label className="field">
                    <span className="mono">Name</span>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </label>

                  <label className="field">
                    <span className="mono">Phone number</span>
                    <input
                      type="tel"
                      required
                      placeholder="+966 5XX XXX XXX"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </label>

                  <label className="field">
                    <span className="mono">Email address</span>
                    <input
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </label>

                  <label className="field">
                    <span className="mono">Company name</span>
                    <input
                      type="text"
                      placeholder="Organization (optional)"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                    />
                  </label>

                  <label className="field field-wide">
                    <span className="mono">Service needed</span>
                    <select
                      required
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                    >
                      <option value="">Select a service</option>
                      {DIVISIONS.map((d) => (
                        <option key={d.id} value={d.title}>
                          {d.title}
                        </option>
                      ))}
                      <option value="Field Projects & MEP (HVAC, Fire Protection, Plumbing, Electrical/Low Current, Fit Out, BMS, Trading)">
                        Field Projects &amp; MEP (HVAC, Fire Protection, Plumbing, Electrical/Low Current, Fit Out, BMS, Trading)
                      </option>
                    </select>
                  </label>

                  <label className="field field-wide">
                    <span className="mono">Message</span>
                    <textarea
                      rows={4}
                      required
                      placeholder="Tell us about your project, facility, or maintenance requirements..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </label>

                  <div className="form-foot">
                    <ActionButton type="submit" variant="dark">
                      Send an enquiry
                    </ActionButton>
                    <span className="form-note">
                      Or email directly at {COMPANY.email}
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section map-sec">
        <div className="wrap">
          <div className="map">
            <iframe
              title="MAMCO Air Al-Khobar Location"
              src={COMPANY.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
