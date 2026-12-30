import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className={styles.inner}>
        <h2 id="about-title" className={styles.heading}>About Briskfold</h2>
        <div className={styles.layout}>
          <div className={styles.statementArea}>
            <h3 className={styles.statement}>An independent digital studio.</h3>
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
            <p>At Briskfold, we work directly with founders and business owners to design and develop websites, web applications and custom software.</p>
            <p>Much of what makes a business distinctive is easy to recognise in person and harder to convey online. It might be the atmosphere of a space, the care behind a service or the way an expert explains a difficult choice. We take time to understand those qualities and let them guide the words, imagery and layout of each website.</p>
            <p>We work with local and international clients. A service that needs little introduction in one market may be unfamiliar in another. We adapt the language, examples and structure of each website to its audience while keeping the brand’s voice consistent.</p>
            <p>When we build software, we look at the same task from different perspectives. In a customer portal, someone waiting for a reply wants to know when to expect one. The team handling enquiries needs to see which requests have gone unanswered the longest. Those priorities shape what each person sees first.</p>
            <p>Clients work with the same person from the first conversation through design, development and launch. We also offer ongoing maintenance and development, so clients can return to a studio that already understands their business when they need to expand a service or introduce a new feature.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
