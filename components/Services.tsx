"use client";

import { useEffect, useRef, useState } from "react";
import ServiceIllustration from "./ServiceIllustration";
import styles from "./Services.module.css";
import { services } from "./services-data";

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
              return <div key={service.title} className={`${styles.item} ${open ? styles.active : ""} motion-service-row`}>
                <h3 className="motion-service-title"><button type="button" className={styles.trigger} aria-expanded={open} aria-controls={`service-content-${index}`} onClick={() => choose(index)} onKeyDown={(event) => onArrow(event, index)}><span className={styles.number}>0{index + 1}</span><span>{service.title}</span><span className={styles.marker} aria-hidden="true">{open ? "−" : "+"}</span></button></h3>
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
