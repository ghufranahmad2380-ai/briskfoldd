"use client";

import { useEffect, useState } from "react";
import styles from "./FAQ.module.css";

const groups = [
  {
    title: "Cost and timing",
    questions: [
      { id: "cost", question: "How are pricing and payments agreed?", answer: "We provide a written quote after understanding the scope. The agreement sets out the price, payment stages and methods before work begins." },
      { id: "timeline", question: "How long will it take, and what do you need from me?", answer: "We agree an estimated timeline in writing. Content and feedback affect timing; send what you have and we agree who prepares anything missing." },
      { id: "hosting", question: "Are domain, hosting and yearly costs included?", answer: "The quote confirms domain, hosting and any recurring costs." },
    ],
  },
  {
    title: "Design and ownership",
    questions: [
      { id: "redesign", question: "Can you redesign my site or build it in Arabic and English?", answer: "Yes. We review what works and agree what changes. Bilingual work is planned from the start so right-to-left layouts and translations can be checked." },
      { id: "revisions", question: "How many design revisions are included?", answer: "Three free rounds. A round is one combined list of changes to the agreed design; new pages or features are quoted separately." },
      { id: "ownership", question: "Who owns the website, and can I update it?", answer: "Ownership, code and licensed materials are set out in your written agreement. Tell us what you need to update so it can be included in the scope." },
    ],
  },
  {
    title: "After launch",
    questions: [
      { id: "support", question: "What support is included after launch?", answer: "Every project includes seven days of free support for fixing problems in work we delivered. New features and further support are quoted separately or covered by a support agreement." },
    ],
  },
] as const;

export default function FAQ() {
  const [enhanced, setEnhanced] = useState(false);
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  useEffect(() => setEnhanced(true), []);

  return (
    <section id="faq" className={`${styles.section} ${enhanced ? styles.enhanced : ""}`} aria-labelledby="faq-title">
      <div className={styles.inner}>
        <div className={styles.headingArea}><h2 id="faq-title">Questions before we start</h2></div>
        <div className={styles.groups}>
          {groups.map((group) => (
            <div key={group.title} className={styles.group}>
              <h3 className={styles.groupHeading}>{group.title}</h3>
              <div>{group.questions.map((item) => {
                const isOpen = !enhanced || openQuestion === item.id;
                return <div key={item.id} className={`${styles.item} ${isOpen ? styles.open : ""}`}>
                  <h4><button id={`faq-button-${item.id}`} type="button" aria-expanded={isOpen} aria-controls={`faq-answer-${item.id}`} onClick={() => setOpenQuestion((current) => current === item.id ? null : item.id)}><span>{item.question}</span><span className={styles.icon} aria-hidden="true">{isOpen ? "−" : "+"}</span></button></h4>
                  <div id={`faq-answer-${item.id}`} className={styles.answer} aria-labelledby={`faq-button-${item.id}`} aria-hidden={enhanced && !isOpen}><div className={styles.answerInner}><p>{item.answer}</p></div></div>
                </div>;
              })}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
