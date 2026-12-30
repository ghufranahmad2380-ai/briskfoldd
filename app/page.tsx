import Hero from "@/components/Hero";
import SelectedWork from "@/components/SelectedWork";
import Services from "@/components/Services";
import Process from "@/components/Process";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MotionDirector from "@/components/MotionDirector";
import LetterGridPreloader from "@/components/LetterGridPreloader";
import footerReveal from "@/components/FooterReveal.module.css";
import StructuredData from "@/components/StructuredData";
import { services } from "@/components/services-data";
import { emailAddress } from "@/components/contactDetails";
import { workPages } from "./work/projects";
import { absoluteUrl, homeDescription, homeTitle, publicPage, siteName, siteUrl } from "./site";

export const metadata = publicPage("/", homeTitle, homeDescription, "/hero-background.png",
  "Briskfold’s illustrated eye framing the sea and an orange sailboat");

const studioId = absoluteUrl("#studio");
const siteGraph = [
  {
    "@type": "Organization", "@id": studioId, name: siteName, url: siteUrl,
    email: emailAddress, description: homeDescription,
    founder: { "@type": "Person", name: "Ghufran" },
    hasOfferCatalog: {
      "@type": "OfferCatalog", name: "Services",
      itemListElement: services.map(({ title, description }) => ({
        "@type": "Offer", itemOffered: { "@type": "Service", name: title, description },
      })),
    },
  },
  {
    "@type": "WebSite", "@id": absoluteUrl("#website"), name: siteName, url: siteUrl,
    publisher: { "@id": studioId }, inLanguage: "en",
  },
  {
    "@type": "ItemList", name: "Selected work",
    itemListElement: workPages.map(({ slug, name }, i) => ({
      "@type": "ListItem", position: i + 1, name, url: absoluteUrl(`/work/${slug}`),
    })),
  },
];

export default function Home() {
  return (
    <>
      <LetterGridPreloader />
      <MotionDirector />
      <StructuredData nodes={siteGraph} />
      <main className={footerReveal.foreground}>
        <Hero />
        <SelectedWork />
        <Services />
        <Process />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
