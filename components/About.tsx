import styles from "./About.module.css";

const details = [
  {
    heading: "Who we are",
    text: "Briskfold builds websites and focused software for businesses. We believe good digital work should be easy to understand, comfortable to use and honest about what it does.",
  },
  {
    heading: "What we do",
    text: "Our work starts with your business, not a template. We ask what you sell, who your customers are and what slows you down. Then we decide what to build. Sometimes that is a clear website; sometimes it is a small tool that replaces a repeated task.",
  },
  {
    heading: "How we work with you",
    text: "You will know what is included before work begins, see the design before it is built and test the result before launch. We explain choices in plain language and say so when something is outside the scope or our experience.",
  },
  {
    heading: "Our work",
    text: "Our projects include websites for a café and two restaurants, where menus, location details and simple ways to order or get in touch matter most.",
  },
] as const;

export default function About() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className={styles.inner}>
        <h2 id="about-title" className={styles.heading}>About Briskfold</h2>
        <div className={styles.layout}>
          <div className={styles.statementArea}>
            <p className={styles.statement}>A small web studio that cares about the details.</p>
          </div>
          <div className={styles.details}>
            {details.map((detail) => (
              <div key={detail.heading} className={styles.block}>
                <h3>{detail.heading}</h3>
                <p>{detail.text}</p>
              </div>
            ))}
            <p className={styles.principles}><strong>Principles:</strong> Clear before clever. Honest scope. Built for real screens.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
