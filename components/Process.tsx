import styles from "./Process.module.css";

const steps = [
  {
    title: "Discover",
    description: "We talk about your business, your customers and the problem you want solved. Together we agree what will be built, what won't, the price and the timeline, and put it in writing.",
    detailLabel: "You provide:",
    detail: "goals, examples you like, existing content.",
  },
  {
    title: "Design",
    description: "We plan the pages or screens and show you the design before building. You get 3 free rounds of design revisions, so changes happen while they are still easy to make.",
    detailLabel: "You get:",
    detail: "page plan and design preview.",
  },
  {
    title: "Build",
    description: "We develop the approved design and share a working link as it progresses. We test on different screen sizes and check links, forms and key actions.",
    detailLabel: "You get:",
    detail: "progress updates and a test version.",
  },
  {
    title: "Launch and support",
    description: "Once you approve, we publish the project and check it on the live address. We hand over the agreed files and access, and explain how updates and support work. Every project includes 7 days of free support after launch for fixing problems in the work we delivered.",
    detailLabel: "You get:",
    detail: "live project, handover notes, agreed support.",
  },
] as const;

export default function Process() {
  return (
    <section id="process" className={styles.section} aria-labelledby="process-title">
      <div className={styles.inner}>
        <div className={styles.headingArea}>
          <h2 id="process-title">How we work together</h2>
        </div>
        <div className={styles.right}>
          <ol className={styles.steps}>
            {steps.map((step, index) => (
              <li key={step.title} className={styles.step}>
                <div className={styles.stepHeading}>
                  <span className={styles.number} aria-hidden="true">{index + 1}.</span>
                  <h3>{step.title}</h3>
                </div>
                <div className={styles.stepContent}>
                  <p className={styles.description}>{step.description}</p>
                  <p className={styles.detail}><strong>{step.detailLabel}</strong> {step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className={styles.note}>A revision round is one combined list of changes to the agreed design. New features or pages are quoted separately. Free support does not include new features or problems caused by changes made by others.</p>
        </div>
      </div>
    </section>
  );
}
