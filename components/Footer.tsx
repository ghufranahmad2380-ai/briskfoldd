import styles from "./Contact.module.css";
import { emailAddress, whatsappContactUrl } from "./contactDetails";

export default function Footer() {
  return <footer className={styles.footer}>
    <div className={styles.footerInner}>
      <span className={`${styles.footerWordmark} motion-footer-brand`}>Briskfold</span>
      <div className={styles.footerLinks}>
        <a href={whatsappContactUrl} target="_blank" rel="noopener noreferrer">WhatsApp: +966 58 142 0556</a>
        <a href={`mailto:${emailAddress}`}>Email: {emailAddress}</a>
        <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </div>
  </footer>;
}
