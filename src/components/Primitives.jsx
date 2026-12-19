import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1];

export function ArrowSvg() {
  return (
    <span className="btn-arrow" aria-hidden="true">
      <svg viewBox="0 0 10 10" fill="none">
        <path d="M1 9L9 1M9 1H2.5M9 1V7.5" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      <svg viewBox="0 0 10 10" fill="none">
        <path d="M1 9L9 1M9 1H2.5M9 1V7.5" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    </span>
  );
}

export function ActionButton({ to, href, children, variant = "light", className = "", onClick, type, disabled }) {
  const cls = `btn btn-${variant} ${className}`.trim();
  const inner = (
    <>
      <span className="roll">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      <ArrowSvg />
    </>
  );

  if (to) {
    return (
      <Link to={to} className={cls} onClick={onClick}>
        {inner}
      </Link>
    );
  }
  if (href) {
    return (
      <a
        href={href}
        className={cls}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        onClick={onClick}
      >
        {inner}
      </a>
    );
  }
  return (
    <button type={type || "button"} className={cls} onClick={onClick} disabled={disabled}>
      {inner}
    </button>
  );
}

export function Label({ children }) {
  return (
    <div className="label">
      <span className="dot" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

export function SplitHeading({ text, as = "h2", className = "", delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });
  const Tag = as;
  const lines = Array.isArray(text) ? text : [text];
  let wordIndex = 0;

  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, li) => (
        <span key={li} className="sh-line">
          {line.split(" ").map((word, wi) => {
            const idx = wordIndex++;
            return (
              <span key={wi} className="sh-mask">
                <motion.span
                  className="sh-word"
                  initial={{ y: "110%" }}
                  animate={inView ? { y: "0%" } : { y: "110%" }}
                  transition={{ duration: 0.9, delay: delay + idx * 0.045, ease: EASE }}
                >
                  {word}
                </motion.span>
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

export function Pic({ src, alt, aspect = "4 / 3", className = "" }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div
      className={`pic ${loaded ? "is-loaded" : ""} ${className}`.trim()}
      style={{ aspectRatio: aspect }}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    </div>
  );
}

export function ScrollStatement({ text }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 45%"],
  });

  const words = text.split(" ");
  return (
    <p ref={ref} className="statement">
      {words.map((w, i) => {
        const start = i / words.length;
        const end = (i + 1) / words.length;
        return <ScrollWord key={i} word={w} progress={scrollYProgress} range={[start, end]} />;
      })}
    </p>
  );
}

function ScrollWord({ word, progress, range }) {
  const color = useTransform(progress, range, ["#8FA39D", "#001914"]);
  return (
    <motion.span className="sw" style={{ color }}>
      {word}{" "}
    </motion.span>
  );
}
