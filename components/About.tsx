import styles from "./About.module.css";
import ProjectComparison from "./ProjectComparison";

function WorkLink({ className = "" }: { className?: string }) {
  return <a href="#work" className={`${styles.workLink} ${className}`}>View selected work <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true"><path d="M4 20 19 5M5 5h14v14" /></svg></a>;
}

export default function About() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className={styles.inner}>
        <div className={styles.topline}><h2 id="about-title" className={styles.heading}>About Briskfold</h2><WorkLink className={styles.desktopWork} /></div>
        <div className={styles.layout}>
          <div className={styles.statementArea}>
            <h3 className={`${styles.statement} motion-about-statement`}><span className="motion-statement-line">An independent</span>{" "}<span className="motion-statement-line">digital studio<span className={`${styles.accent} motion-studio-accent`}>.</span></span></h3>
            <ProjectComparison />
          </div>
          <div className={`${styles.details} motion-about-detail`}>
            <p className={styles.lead}>At Briskfold, we work directly with founders and business owners to design and develop websites, web applications and custom software.</p>
            <p>Much of what makes a business distinctive is easy to recognise in person and harder to convey online. It might be the atmosphere of a space, the care behind a service or the way an expert explains a difficult choice. We take time to understand those qualities and let them guide the words, imagery and layout of each website.</p>
            <p>We work with local and international clients. A service that needs little introduction in one market may be unfamiliar in another. We adapt the language, examples and structure of each website to its audience while keeping the brand’s voice consistent.</p>
            <p>When we build software, we look at the same task from different perspectives. In a customer portal, someone waiting for a reply wants to know when to expect one. The team handling enquiries needs to see which requests have gone unanswered the longest. Those priorities shape what each person sees first.</p>
            <p>Clients work with the same person from the first conversation through design, development and launch. We also offer ongoing maintenance and development, so clients can return to a studio that already understands their business when they need to expand a service or introduce a new feature.</p>
          </div>
        </div>
        <div className={styles.mobileWork}><WorkLink /></div>
      </div>
    </section>
  );
}
