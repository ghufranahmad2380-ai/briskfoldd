"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./SelectedWork.module.css";

const projects = [
  {
    name: "LYLIA Café",
    type: "Specialty café website",
    url: "https://lyliacafe.vercel.app",
    description: "A website for a specialty coffee shop in Al Jubail, shaped around a calm, unhurried café experience. Visitors can explore featured coffees and desserts, browse a menu with prices in Saudi riyals, see the billiards lounge and its rates, and find the café with a map and directions.",
    included: ["Featured coffees and desserts", "Full menu with Saudi riyal prices", "Billiards lounge and rates", "Map and directions"],
    image: "lylia",
    phoneSide: "right",
  },
  {
    name: "Tasty Broasted",
    type: "Restaurant website",
    url: "https://tastybroasted.vercel.app",
    description: "A website for a broasted chicken and shawarma restaurant in Al Khobar. It introduces the food and the restaurant's story, groups the menu into broasted, seafood, sandwiches, burgers, and fresh juices, and gives visitors direct ways to call, order on HungerStation, or find the restaurant.",
    included: ["Restaurant story", "Categorized menu with prices", "Phone and HungerStation ordering links", "Location and map link"],
    image: "tasty-broasted",
    phoneSide: "left",
  },
  {
    name: "Lahori Desi Restaurant",
    type: "Restaurant website",
    url: "https://matam-lahori.vercel.app",
    description: "A website for traditional Lahori food, with signature dishes and a menu of anda chana, paya, tawa specialties, desi favorites, and naan. Its story draws on Pakistani food and hospitality.",
    included: ["Signature dish showcase", "Menu organized by dish type", "Restaurant story and hospitality"],
    image: "matam-lahori",
    phoneSide: "left",
  },
] as const;

export default function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);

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

    return () => observer.disconnect();
  }, []);

  return (
    <section id="work" ref={sectionRef} className={styles.section} aria-labelledby="work-title">
      <div className={styles.inner}>
        <div className={styles.heading}>
          <h2 id="work-title">Selected work</h2>
        </div>
        <div className={styles.projects}>
          {projects.map((project, index) => (
            <article key={project.image} className={`${styles.project} ${index === 1 ? styles.reverse : ""}`} aria-labelledby={`${project.image}-title`}>
              <div className={`${styles.media} ${project.phoneSide === "left" ? styles.phoneLeft : ""}`}>
                <div className={styles.desktopFrame}>
                  <Image src={`/work/${project.image}-desktop.webp`} alt={`${project.name} website on desktop`} width={1440} height={900} sizes="(max-width: 767px) calc(100vw - 72px), (max-width: 1200px) 52vw, 660px" className={styles.desktopImage} />
                </div>
                <div className={styles.phoneFrame}>
                  <Image src={`/work/${project.image}-mobile.webp`} alt={`${project.name} website on mobile`} width={390} height={844} sizes="(max-width: 767px) 110px, 160px" className={styles.phoneImage} />
                </div>
              </div>
              <div className={styles.copy}>
                <p className={styles.type}>{project.type}</p>
                <h3 id={`${project.image}-title`}>{project.name}</h3>
                <p className={styles.description}>{project.description}</p>
                <div className={styles.included}>
                  <h4>What&apos;s included</h4>
                  <ul>{project.included.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
                <a className={styles.visit} href={project.url} target="_blank" rel="noopener noreferrer">Visit site <span aria-hidden="true">↗</span></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
