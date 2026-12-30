import styles from "./Services.module.css";

const services = [
  {
    title: "1. Websites",
    description: "Your website is often the first place a customer checks before they call, visit or order. We design and build websites that explain what you offer, look true to your business and make the next step obvious. We start by learning who your customers are and what they need to find, then plan the pages, design the layout and build it to work comfortably on phones, tablets and computers. Before launch, we test links, forms and key pages, and agree how updates and support will work.",
    bestFor: "restaurants, cafés, shops and service businesses.",
    includes: "page planning, custom design, mobile layouts, contact or order options, basic search setup, speed checks, launch.",
  },
  {
    title: "2. Web applications and SaaS",
    description: "Some ideas need more than pages. We build web applications where users sign in, manage information and return to get work done. We begin by defining the problem and the smallest version worth testing, so time isn't spent on features nobody uses. You review the designs and working progress as we go. Security, data handling, hosting and ongoing costs are discussed before development starts.",
    bestFor: "founders and businesses with a clear process or product idea.",
    includes: "scoping, user flows, interface design, accounts and dashboards, testing, deployment, documentation.",
  },
  {
    title: "3. Micro-SaaS and business tools",
    description: "Small, repeated tasks can quietly take hours out of a week. We build focused tools for one job, such as tracking orders, calculating costs or following up with customers. We look at how you do the task now, remove unnecessary steps and create a simple first version your team can try. New features are added only when real use shows they help.",
    bestFor: "small businesses relying on notebooks, spreadsheets or chat messages.",
    includes: "workflow review, focused design, simple setup, data backup or export, support as agreed.",
  },
] as const;

export default function Services() {
  return (
    <section id="services" className={styles.section} aria-labelledby="services-title">
      <div className={styles.inner}>
        <h2 id="services-title" className={styles.heading}>Services</h2>
        <div className={styles.list}>
          {services.map((service) => (
            <article key={service.title} className={styles.service}>
              <h3>{service.title}</h3>
              <div className={styles.content}>
                <p className={styles.description}>{service.description}</p>
                <div className={styles.details}>
                  <p><strong>Best for:</strong> {service.bestFor}</p>
                  <p><strong>Includes:</strong> {service.includes}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
