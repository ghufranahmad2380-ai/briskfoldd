"use client";

import { useEffect, useState } from "react";
import styles from "./FAQ.module.css";

const groups = [
  {
    title: "Cost and timing",
    questions: [
      { id: "cost", question: "How much does a website cost?", answer: "It depends on the pages and features. We give you a written quote after understanding what you need, before any work starts." },
      { id: "timeline", question: "How long does it take?", answer: "Timelines depend on scope and how quickly content and feedback arrive. We agree an estimated timeline in writing." },
      { id: "hosting", question: "Are domain and hosting included?", answer: "We confirm these in your quote, including any yearly costs." },
      { id: "start", question: "How do I start a project?", answer: "Send us a message about your business and what you need. We ask a few questions, then send a written quote." },
      { id: "payments", question: "How do payments work?", answer: "Payment stages and methods are set out in your written agreement before work begins." },
    ],
  },
  {
    title: "Design and features",
    questions: [
      { id: "revisions", question: "How many revisions are included?", answer: "3 free rounds of design revisions. A round is one combined list of changes to the agreed design." },
      { id: "content", question: "Do I need to have my text and photos ready?", answer: "It helps. Send what you have, and we agree who prepares anything missing." },
      { id: "phones", question: "Will it work on phones?", answer: "Yes. We design and test for phones, tablets and computers." },
      { id: "redesign", question: "Can you redesign my existing website?", answer: "Yes. We review what you have, keep what works and agree what should change." },
      { id: "ordering", question: "Can you add online ordering?", answer: "We can discuss it. A simple option is sending orders through WhatsApp. Online payment needs separate review." },
      { id: "languages", question: "Can my website be in Arabic and English?", answer: "We can plan for both. Tell us at the start, because Arabic needs a right-to-left layout and checked translations." },
      { id: "updates", question: "Can I update the website myself?", answer: "This depends on how it is built. Tell us if you need to change prices, menus or text, and we include that in the scope." },
    ],
  },
  {
    title: "After launch",
    questions: [
      { id: "support", question: "Is support included?", answer: "Yes, 7 days of free support after launch for fixing problems in the work we delivered. New features are quoted separately." },
      { id: "ownership", question: "Who owns the website?", answer: "Ownership, code and licensed materials are set out in your written agreement." },
      { id: "after-support", question: "What happens after the 7-day support period?", answer: "Further changes or fixes are quoted separately or covered by a support agreement." },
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
        <div className={styles.headingArea}>
          <h2 id="faq-title">Questions before we start</h2>
        </div>
        <div className={styles.groups}>
          {groups.map((group) => (
            <div key={group.title} className={styles.group}>
              <h3 className={styles.groupHeading}>{group.title}</h3>
              <div>
                {group.questions.map((item) => {
                  const isOpen = !enhanced || openQuestion === item.id;
                  return (
                    <div key={item.id} className={`${styles.item} ${isOpen ? styles.open : ""}`}>
                      <h4>
                        <button id={`faq-button-${item.id}`} type="button" aria-expanded={isOpen} aria-controls={`faq-answer-${item.id}`} onClick={() => setOpenQuestion((current) => current === item.id ? null : item.id)}>
                          <span>{item.question}</span>
                          <span className={styles.icon} aria-hidden="true">{isOpen ? "−" : "+"}</span>
                        </button>
                      </h4>
                      <div id={`faq-answer-${item.id}`} className={styles.answer} aria-labelledby={`faq-button-${item.id}`} aria-hidden={enhanced && !isOpen}>
                        <div className={styles.answerInner}><p>{item.answer}</p></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
