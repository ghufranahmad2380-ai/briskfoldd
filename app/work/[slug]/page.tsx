import Image from "next/image";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import MotionDirector from "@/components/MotionDirector";
import EnquiryDemo from "@/components/EnquiryDemo";
import StructuredData from "@/components/StructuredData";
import { absoluteUrl, publicPage, siteName, siteUrl } from "../../site";
import { workPages } from "../projects";
import styles from "./work.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return workPages.map(({ slug }) => ({ slug }));
}

function getWork(slug: string) {
  return workPages.find((work) => work.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const work = getWork((await params).slug);
  return publicPage(`/work/${work.slug}`, `${work.title} | ${siteName}`, work.summary,
    work.images[0] ?? "/hero-background.png",
    work.website ? `${work.name} website on desktop` : "Briskfold’s eye and sailboat illustration");
}

export default async function WorkPage({ params }: Props) {
  const work = getWork((await params).slug);
  const next = workPages[(workPages.indexOf(work) + 1) % workPages.length];
  const url = absoluteUrl(`/work/${work.slug}`);
  const project = work.website;

  return (
    <>
      <MotionDirector />
      <StructuredData nodes={[
        {
          "@type": "CreativeWork", name: work.name, url, description: work.summary,
          genre: work.classification, image: work.images.map(absoluteUrl),
          creator: { "@type": "Organization", "@id": absoluteUrl("#studio"), name: siteName, url: siteUrl },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: siteName, item: siteUrl },
            { "@type": "ListItem", position: 2, name: work.name, item: url },
          ],
        },
      ]} />
      <div className={styles.page} id="top">
        <a className="skip-link" href="#project">Skip to project</a>
        <header className={styles.header}>
          <a className={styles.wordmark} href="/">Briskfold</a>
          <nav aria-label="Project navigation">
            <a href="/#work">All work</a>
            <a href="/#contact">Contact</a>
          </nav>
          <span data-menu-slot className="navigation-slot" />
        </header>
        <main id="project" tabIndex={-1}>
          <div className={styles.intro}>
            <div>
              <p className={styles.kind}>{work.classification}</p>
              <h1>{work.name}</h1>
            </div>
            <div className={styles.summary}>
              <p>{work.summary}</p>
              {project && <a className={styles.link} href={project.url}>{project.action} <span aria-hidden="true">→</span></a>}
            </div>
          </div>
          {project ? (
            <figure className={styles.screens}>
              <Image src={work.images[0]} width={1440} height={900} sizes="(max-width: 1240px) 72vw, 860px"
                loading="eager" fetchPriority="high" alt={`${work.name} homepage on desktop`} />
              <Image src={work.images[1]} width={390} height={844} sizes="(max-width: 1240px) 21vw, 248px"
                alt={`${work.name} homepage on mobile`} />
            </figure>
          ) : work.slug === "briskfold" ? (
            <figure className={styles.study}>
              <Image src="/hero-background.png" width={1672} height={941} loading="eager" fetchPriority="high"
                sizes="(max-width: 1240px) 63vw, 740px" alt="Wide print with space for the headline beside the eye" />
              <Image src="/hero-mobile.png" width={941} height={941}
                sizes="(max-width: 1240px) 35vw, 410px" alt="Square crop centred on the ocean strip and sailboat" />
              <figcaption>Desktop and mobile crops of the original artwork</figcaption>
            </figure>
          ) : (
            <>
              <noscript>Turn on JavaScript to change the sample enquiries below.</noscript>
              <EnquiryDemo />
            </>
          )}
          <div className={styles.story}>
            {work.chapters.map(([heading, text]) => (
              <section key={heading}>
                <h2>{heading}</h2>
                <p>{text}</p>
              </section>
            ))}
          </div>
          <nav className={styles.more} aria-label="Continue exploring">
            <a href="/#contact">Discuss a similar project</a>
            <a href={`/work/${next.slug}`}>Next project <span>{next.name} →</span></a>
          </nav>
        </main>
      </div>
      <Footer />
    </>
  );
}
