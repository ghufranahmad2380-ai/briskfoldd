import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className={styles.inner}>
        <h2 id="about-title" className={styles.heading}>About Briskfold</h2>
        <div className={styles.layout}>
          <div className={styles.statementArea}>
            <p className={styles.statement}>A small studio. A clear way of working.</p>
            <svg className={styles.illustration} viewBox="0 0 420 270" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
              <defs><pattern id="about-print-dots" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="var(--color-deep)" opacity=".4" /></pattern></defs>
              <path d="M38 29h275v204H38z" fill="var(--color-ivory)" stroke="var(--color-deep)" strokeWidth="2" />
              <path d="M38 29h275v31H38z" fill="var(--color-deep)" />
              <path d="M64 89h135M64 109h107" stroke="var(--color-deep)" strokeWidth="6" />
              <path d="M64 142h156M64 157h138M64 172h153" stroke="var(--color-deep)" strokeOpacity=".48" strokeWidth="3" />
              <path d="M241 83h50v112h-50z" fill="var(--color-teal)" />
              <path d="M241 83h50v112h-50z" fill="url(#about-print-dots)" />
              <path d="M257 195v46h126l-31-46z" fill="var(--color-ivory)" stroke="var(--color-deep)" strokeWidth="2" />
              <path d="M257 195h126l-31 46H226z" fill="var(--color-warm-paper)" stroke="var(--color-deep)" strokeWidth="2" />
              <path d="M368 184h18v18M43 205H25v-18" fill="none" stroke="var(--color-gold)" strokeWidth="5" />
            </svg>
          </div>
          <div className={styles.details}>
            <h3>A note from Ghufran</h3>
            <p>I&apos;m Ghufran, founder of Briskfold. I design and build the websites and tools you see here. My first question is usually about a task. What should a customer be able to do on your site? What does your team still handle by hand? Your answers shape the plan. You’ll see a design before I build it and try a working version before launch.</p>
            <div className={styles.principles}><span>Clear before clever.</span><span>Honest scope.</span><span>Built for real screens.</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
