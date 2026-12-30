"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import styles from "./SelectedWork.module.css";
import { projects } from "./projects";

const EnquiryDemo = dynamic(() => import("./EnquiryDemo"), { loading: () => <p>Opening the demo…</p> });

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
          <p>Browse the websites, try a working tool or see how we designed Briskfold.</p>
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
                <div className={styles.actions}>
                  <a className={styles.visit} href={`/work/${project.image}`}>Read the case study<span className="sr-only"> for {project.name}</span></a>
                  <a className={styles.visit} href={project.url} target="_blank" rel="noopener noreferrer">{project.action}<span className="sr-only"> for {project.name} (opens in a new tab)</span>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 13 13 3M4 3h9v9" /></svg>
                  </a>
                </div>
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
                <p className={styles.description}>Which enquiries still need a reply? Try moving a request from New to Follow-up and watch the list and totals change.</p>
                <div className={styles.actions}>
                  <button ref={demoButtonRef} type="button" className={styles.demoButton} aria-expanded={demoOpen} aria-controls={demoOpen ? "enquiry-demo" : undefined} onClick={() => demoOpen ? closeDemo() : setDemoOpen(true)}>{demoOpen ? "Close the demo" : "Try the demo"} <span aria-hidden="true">{demoOpen ? "×" : "→"}</span></button>
                  <a className={styles.visit} href="/work/enquiry-tracker">Open full tracker<span className="sr-only"> demo</span></a>
                </div>
                <noscript><p>The interactive demo needs JavaScript.</p></noscript>
              </div>
              {demoOpen && <EnquiryDemo onClose={closeDemo} />}
            </article>}
          </Fragment>)}
        </div>
        <div className={styles.moreWork}>
          <a className={styles.enquiry} href="/work/briskfold">How we designed Briskfold <span aria-hidden="true">→</span></a>
          <a className={styles.enquiry} href="#contact">Discuss a similar project <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  );
}
