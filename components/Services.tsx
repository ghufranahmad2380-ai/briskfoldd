"use client";

import { useEffect, useRef, useState } from "react";
import ServiceIllustration from "./ServiceIllustration";
import styles from "./Services.module.css";

const services = [
  {
    title: "Websites",
    description: "Custom websites that explain your offer and give visitors a clear way to enquire, book or order. For businesses ready to replace a confusing or outdated site, we design responsive pages with clear navigation and meaningful actions. A restaurant menu or service landing page is one example.",
    suitable: "Businesses that need a strong public presence.",
  },
  {
    title: "Web applications and SaaS",
    description: "Interactive applications for work people return to: customer portals, dashboards and early-stage software products. For founders or teams whose process needs accounts, data and repeat actions, we shape a testable first version. An enquiry portal can keep requests and follow-ups in one place.",
    suitable: "Founders and teams with a defined workflow or product idea.",
  },
  {
    title: "Micro-SaaS and business tools",
    description: "Small tools for one recurring job, useful when spreadsheets or chat threads make work hard to track. We simplify the workflow and build a focused first version. Examples include order trackers, cost calculators and follow-up lists.",
    suitable: "Small teams with a repeated task to simplify.",
  },
] as const;

export default function Services() {
  const root = useRef<HTMLElement>(null);
  const [enhanced, setEnhanced] = useState(false);
  const [active, setActive] = useState<number | null>(0);
  useEffect(() => setEnhanced(true), []);

  function choose(index: number) {
    setActive((current) => current === index && window.innerWidth < 768 ? null : index);
  }

  function onArrow(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = event.key === "ArrowDown" ? (index + 1) % services.length : event.key === "ArrowUp" ? (index - 1 + services.length) % services.length : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    root.current?.querySelectorAll<HTMLButtonElement>(`.${styles.trigger}`)[next]?.focus();
  }

  return (
    <section id="services" ref={root} className={`${styles.section} ${enhanced ? styles.enhanced : ""}`} aria-labelledby="services-title">
      <div className={styles.inner}>
        <div className={styles.heading}><h2 id="services-title">Services</h2><p>From the first public page to the tool your team uses every day.</p></div>
        <div className={styles.layout}>
          <div className={styles.list}>
            {services.map((service, index) => {
              const open = !enhanced || active === index;
              return <div key={service.title} className={`${styles.item} ${open ? styles.active : ""}`}>
                <h3><button type="button" className={styles.trigger} aria-expanded={open} aria-controls={`service-content-${index}`} onClick={() => choose(index)} onKeyDown={(event) => onArrow(event, index)}><span className={styles.number}>0{index + 1}</span><span>{service.title}</span><span className={styles.marker} aria-hidden="true">{open ? "−" : "+"}</span></button></h3>
                <div id={`service-content-${index}`} className={styles.content} aria-hidden={enhanced && !open}><div className={styles.contentInner}>
                  <p>{service.description}</p><p className={styles.suitable}><strong>Best for</strong> {service.suitable}</p>
                </div></div>
              </div>;
            })}
          </div>
          <div className={styles.visual} aria-hidden="true"><ServiceIllustration key={active ?? 0} kind={(active ?? 0) as 0 | 1 | 2} /></div>
        </div>
      </div>
    </section>
  );
}
