"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import styles from "./SelectedWork.module.css";

const EnquiryDemo = dynamic(() => import("./EnquiryDemo"), { loading: () => <p>Opening the demo…</p> });

const projects = [
  {
    name: "Tasty Broasted",
    classification: "Commissioned client project",
    type: "Website design and development · Complete",
    url: "https://tastybroasted.vercel.app",
    description: "Customers can browse Tasty Broasted's menu by category and choose how to order. We placed phone and HungerStation links alongside the menu so visitors can move from choosing a dish to placing an order. A location link also helps those planning to visit.",
    decision: "A category-led menu keeps the food easy to scan.",
    solution: "Phone, HungerStation and location links provide clear next steps.",
    image: "tasty-broasted",
    phoneSide: "left",
    action: "Visit website",
  },
  {
    name: "LYLIA Café",
    classification: "Independent concept",
    type: "Website design and development · Complete",
    url: "https://lyliacafe.vercel.app",
    description: "A calm café website that presents featured coffees and desserts, the menu, billiards lounge and directions without rushing the visitor.",
    decision: "Quiet spacing gives the food and café atmosphere room to lead.",
    solution: "Menu prices, lounge rates and a map make practical details easy to find.",
    image: "lylia",
    phoneSide: "right",
    action: "View concept",
  },
  {
    name: "Lahori Desi Restaurant",
    classification: "Independent concept",
    type: "Website design and development · Complete",
    url: "https://matam-lahori.vercel.app",
    description: "An expressive introduction to traditional Lahori food, with signature dishes and the restaurant's story brought to the front.",
    decision: "Dish imagery and clear categories carry the food's character.",
    solution: "Visitors can browse anda chana, paya, tawa specialties and naan.",
    image: "matam-lahori",
    phoneSide: "left",
    action: "View concept",
  },
] as const;

export default function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const demoButtonRef = useRef<HTMLButtonElement>(null);
  const [demoOpen, setDemoOpen] = useState(false);

  function closeDemo() {
    setDemoOpen(false);
    requestAnimationFrame(() => demoButtonRef.current?.focus());
  }

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !sectionRef.current || !("IntersectionObserver" in window)) return;

    const cards = sectionRef.current.querySelectorAll<HTMLElement>(`.${styles.project}`);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add(styles.visible);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -32px 0px" });

    cards.forEach((card) => {
      card.classList.add(styles.pending);
      observer.observe(card);
    });

    const fallback = window.setTimeout(() => cards.forEach((card) => card.classList.add(styles.visible)), 1800);
    return () => { window.clearTimeout(fallback); observer.disconnect(); };
  }, []);

  return (
    <section id="work" ref={sectionRef} className={styles.section} aria-labelledby="work-title">
      <div className={styles.inner}>
        <div className={styles.heading}>
          <h2 id="work-title">Selected work</h2>
          <p>Websites with a clear purpose, and a small tool you can try for yourself.</p>
        </div>
        <div className={styles.projects}>
          {projects.map((project, index) => <Fragment key={project.image}>
            <article className={`${styles.project} ${index === 0 ? styles.featured : styles.concept} ${index === 1 ? styles.reverse : ""}`} aria-labelledby={`${project.image}-title`}>
              <div className={`${styles.media} ${project.phoneSide === "left" ? styles.phoneLeft : ""}`}>
                <div className={styles.desktopFrame}>
                  <Image src={`/work/${project.image}-desktop.webp`} alt={`${project.name} website on desktop`} width={1440} height={900} sizes="(max-width: 767px) calc(100vw - 60px), (max-width: 1200px) 52vw, 660px" className={styles.desktopImage} />
                </div>
                <div className={styles.phoneFrame}>
                  <Image src={`/work/${project.image}-mobile.webp`} alt={`${project.name} website on mobile`} width={390} height={844} sizes="(max-width: 767px) 104px, 140px" className={styles.phoneImage} />
                </div>
              </div>
              <div className={styles.copy}>
                <p className={styles.classification}>{project.classification}</p>
                <h3 id={`${project.image}-title`}>{project.name}</h3>
                <p className={styles.type}>{project.type}</p>
                <p className={styles.description}>{project.description}</p>
                <dl className={styles.caseNotes}>
                  <div><dt>Design decision</dt><dd>{project.decision}</dd></div>
                  <div><dt>Functional solution</dt><dd>{project.solution}</dd></div>
                </dl>
                <a className={styles.visit} href={project.url} target="_blank" rel="noopener noreferrer">{project.action} <span aria-hidden="true">↗</span></a>
              </div>
            </article>
            {index === 0 && <article className={styles.demoTeaser} aria-labelledby="demo-title">
              <div className={styles.demoPreview} aria-hidden="true">
                <div className={styles.previewBar}><span>Enquiry Tracker</span><span>Sample data</span></div>
                <div className={styles.previewCounts}><div><span>New</span><strong>02</strong></div><div><span>Follow-up</span><strong>02</strong></div><div><span>Completed</span><strong>01</strong></div></div>
                <div className={styles.previewRows}><div><span>Sample enquiry 01</span><span>Website</span><i /></div><div><span>Sample enquiry 02</span><span>Business tool</span><i /></div><div><span>Sample enquiry 03</span><span>Web application</span><i /></div></div>
              </div>
              <div className={styles.demoCopy}>
                <p className={styles.classification}>Interactive concept · Sample data</p>
                <h3 id="demo-title">Enquiry Tracker</h3>
                <p className={styles.description}>A focused business tool for seeing what came in, what needs a reply and what has been completed. Open the demo to filter fictional enquiries and change their status.</p>
                <button ref={demoButtonRef} type="button" className={styles.demoButton} aria-expanded={demoOpen} aria-controls={demoOpen ? "enquiry-demo" : undefined} onClick={() => demoOpen ? closeDemo() : setDemoOpen(true)}>{demoOpen ? "Close the demo" : "Try the demo"} <span aria-hidden="true">{demoOpen ? "×" : "→"}</span></button>
                <noscript><p>The interactive demo needs JavaScript.</p></noscript>
              </div>
              {demoOpen && <EnquiryDemo onClose={closeDemo} />}
            </article>}
          </Fragment>)}
        </div>
        <a className={styles.enquiry} href="#contact">Discuss a similar project <span aria-hidden="true">→</span></a>
      </div>
    </section>
  );
}
