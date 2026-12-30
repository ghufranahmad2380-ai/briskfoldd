import styles from "./Process.module.css";

const steps = [
  {
    title: "Discover",
    description: "We learn what your business needs, then agree the written scope, price and estimated timeline.",
    detailLabel: "You get:",
    detail: "a written project scope.",
  },
  {
    title: "Design",
    description: "We plan the pages or screens and show you a design preview. Three free rounds of design revisions are included.",
    detailLabel: "You get:",
    detail: "a page plan and approved design.",
  },
  {
    title: "Build",
    description: "We build the approved design, share working previews and test links, forms and key actions across screen sizes.",
    detailLabel: "You get:",
    detail: "progress updates and a test version.",
  },
  {
    title: "Launch and support",
    description: "After approval, we publish and check the live project, then hand over the agreed files and access. Seven days of fixes for our delivered work are included.",
    detailLabel: "You get:",
    detail: "a live project, handover notes and support options.",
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
                  <span className={styles.number} aria-hidden="true">0{index + 1}</span>
                  <h3>{step.title}</h3>
                </div>
                <div className={styles.stepContent}>
                  <p className={styles.description}>{step.description}</p>
                  <p className={styles.detail}><strong>{step.detailLabel}</strong> {step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className={styles.note}>A revision round is one combined list of changes to the agreed design. New features or pages are quoted separately. The seven days of included fixes cover problems in work we delivered, not new features or changes made by others. Ongoing support is agreed separately.</p>
        </div>
      </div>
    </section>
  );
}
