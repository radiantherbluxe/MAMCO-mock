import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Lenis from "lenis";
import {
  Preloader,
  Navbar,
  Footer,
  ScrollToTopFab,
  PageWipe,
} from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

const ROUTE_META = {
  "/": {
    title: "MAMCO Air | HVAC Design, Projects, Fabrication & Maintenance in KSA",
    description:
      "Since 2000, Mohammed Ali Al Musallam General Contracting Co. (MAMCO Air) delivers HVAC design, DX/VRF/Chiller projects, duct fabrication, preventive maintenance, and DDC/BMS controls in Al-Khobar, KSA.",
    canonical: "https://www.mamcoair.com/",
  },
  "/about-us": {
    title: "About Us | MAMCO Air — HVAC Contracting Since 2000 in Al-Khobar",
    description:
      "Learn about MAMCO Air (Mohammed Ali Al Musallam General Contracting Co.), our quality control program (SASO, ASHRAE, AMCA, SMACNA, ISO), history, and leadership in Saudi Arabia.",
    canonical: "https://www.mamcoair.com/about-us",
  },
  "/services": {
    title: "HVAC Services | Design, DX/VRF, Chillers, Duct Fabrication & BMS — MAMCO Air",
    description:
      "Explore MAMCO Air's five HVAC divisions: Design & Engineering, DX/VRF/Chiller/Cold Storage/Precision Cooling Projects, Square & Spiral Duct Fabrication, AMC Maintenance, and DDC/BMS Controls.",
    canonical: "https://www.mamcoair.com/services",
  },
  "/contact-us": {
    title: "Contact Us | MAMCO Air — Al-Khobar Office & Workshop",
    description:
      "Contact MAMCO Air in Al-Khobar (King Saud Street) or our Sinayiat Alfawaziya workshop for HVAC quotes, duct fabrication, and Annual Maintenance Contracts.",
    canonical: "https://www.mamcoair.com/contact-us",
  },
};

function AppShell() {
  const { pathname } = useLocation();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const meta = ROUTE_META[pathname] || ROUTE_META["/"];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute("content", meta.description);
    const canonEl = document.querySelector('link[rel="canonical"]');
    if (canonEl) canonEl.setAttribute("href", meta.canonical);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", meta.description);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute("content", meta.canonical);
  }, [pathname]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <AnimatePresence>
        {!loaded && <Preloader onDone={() => setLoaded(true)} />}
      </AnimatePresence>

      <PageWipe routeKey={pathname} />
      <Navbar />

      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Footer />
      <ScrollToTopFab />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
