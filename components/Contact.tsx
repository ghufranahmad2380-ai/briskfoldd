"use client";

import { useEffect, useState, type FormEvent } from "react";
import styles from "./Contact.module.css";
import { emailAddress, whatsappContactUrl } from "./contactDetails";
import ContactMethodIcon from "./ContactMethodIcon";
const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim() ?? "";

type Values = {
  name: string;
  email: string;
  phone: string;
  businessName: string;
  service: string;
  message: string;
};

type RequiredField = "name" | "email" | "message";
type FormErrors = Partial<Record<RequiredField, string>>;
type Status = "idle" | "sending" | "success" | "error" | "unavailable";

const emptyValues: Values = {
  name: "",
  email: "",
  phone: "",
  businessName: "",
  service: "Not sure",
  message: "",
};

function validate(values: Values): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!values.email.trim()) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (!values.message.trim()) errors.message = "Tell us about your project.";
  else if (values.message.length > 800) errors.message = "Keep your message to 800 characters or fewer.";
  return errors;
}

function whatsappEnquiryUrl(values: Values) {
  const lines = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Business name: ${values.businessName.trim()}`,
    `Service: ${values.service}`,
    `Message: ${values.message}`,
  ];
  return `https://wa.me/966581420556?text=${encodeURIComponent(lines.join("\n"))}`;
}

export default function Contact() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [botcheck, setBotcheck] = useState(false);
  const whatsappEnquiry = whatsappEnquiryUrl(values);

  function updateField(field: keyof Values, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (field === "name" || field === "email" || field === "message") {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  function startNewEnquiry() {
    setValues(emptyValues);
    setErrors({});
    setStatus("idle");
    setBotcheck(false);
    document.getElementById("contact-name")?.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending" || status === "success" || botcheck) return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstError = (Object.keys(nextErrors) as RequiredField[])[0];
    if (firstError) {
      setStatus("idle");
      document.getElementById(`contact-${firstError}`)?.focus();
      return;
    }

    if (!web3FormsKey) {
      setStatus("unavailable");
      return;
    }

    setStatus("sending");
    try {
      // Web3Forms delivers to the email address associated with this access key.
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          "Business name": values.businessName.trim(),
          service: values.service,
          message: values.message,
          replyto: values.email.trim(),
          subject: "New Briskfold project enquiry",
          botcheck,
        }),
      });
      const result = await response.json() as { success?: boolean };
      setStatus(response.ok && result.success === true ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  const showFollowUp = status === "success" || status === "error" || status === "unavailable";

  return (
      <section id="contact" className={styles.section} aria-labelledby="contact-title">
        <div className={styles.inner}>
          <div className={`${styles.intro} motion-contact-item`}>
            <h2 id="contact-title">Contact</h2>
            <p className={styles.invitation}>Tell me about your project.</p>
            <p className={styles.explanation}>Share a few details and I&apos;ll reply so we can discuss scope and next steps.</p>
            <div className={styles.contactLinks}>
              <div><a href={whatsappContactUrl} target="_blank" rel="noopener noreferrer"><ContactMethodIcon kind="whatsapp" />WhatsApp</a></div>
              <div><a href={`mailto:${emailAddress}`}><ContactMethodIcon kind="email" />Email us</a></div>
            </div>
          </div>

          <form className={styles.form} method="post" onSubmit={handleSubmit} noValidate>
            <noscript>Use the email or WhatsApp link to get in touch when JavaScript is off.</noscript>
            <fieldset disabled={!ready || status === "sending" || status === "success"}>
              <legend className={styles.formTitle}>Project enquiry</legend>
              <div className={`${styles.fields} motion-form-fields`}>
                <div className={styles.field}>
                  <label htmlFor="contact-name">Name <span aria-hidden="true">*</span></label>
                  <input id="contact-name" name="name" autoComplete="name" required maxLength={120} value={values.name} onChange={(event) => updateField("name", event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} />
                  {errors.name && <p id="contact-name-error" className={styles.error} role="alert">{errors.name}</p>}
                </div>
                <div className={styles.field}>
                  <label htmlFor="contact-email">Email <span aria-hidden="true">*</span></label>
                  <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} value={values.email} onChange={(event) => updateField("email", event.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} />
                  {errors.email && <p id="contact-email-error" className={styles.error} role="alert">{errors.email}</p>}
                </div>
                <div className={styles.field}>
                  <label htmlFor="contact-phone">Phone <span className={styles.optional}>(optional)</span></label>
                  <input id="contact-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} value={values.phone} onChange={(event) => updateField("phone", event.target.value)} />
                </div>
                <div className={styles.field}>
                  <label htmlFor="contact-business">Business name <span className={styles.optional}>(optional)</span></label>
                  <input id="contact-business" name="businessName" autoComplete="organization" maxLength={120} value={values.businessName} onChange={(event) => updateField("businessName", event.target.value)} />
                </div>
                <div className={`${styles.field} ${styles.full}`}>
                  <label htmlFor="contact-service">Service</label>
                  <select id="contact-service" name="service" value={values.service} onChange={(event) => updateField("service", event.target.value)}>
                    <option>Website</option>
                    <option>Web application or SaaS</option>
                    <option>Business tool</option>
                    <option>Not sure</option>
                  </select>
                </div>
                <div className={`${styles.field} ${styles.full}`}>
                  <label htmlFor="contact-message">Message <span aria-hidden="true">*</span></label>
                  <textarea id="contact-message" name="message" required maxLength={800} value={values.message} onChange={(event) => updateField("message", event.target.value)} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error contact-message-count" : "contact-message-count"} />
                  <span id="contact-message-count" className={styles.count}>{values.message.length}/800</span>
                  {errors.message && <p id="contact-message-error" className={styles.error} role="alert">{errors.message}</p>}
                </div>
              </div>
              <div className={styles.honeypot} aria-hidden="true"><label htmlFor="contact-botcheck">Leave this blank</label><input id="contact-botcheck" name="botcheck" type="checkbox" tabIndex={-1} checked={botcheck} onChange={(event) => setBotcheck(event.target.checked)} /></div>
              <button className={styles.submit} type="submit">{status === "sending" ? "Sending…" : status === "success" ? "Email sent" : "Send enquiry"}</button>
              <p className={styles.privacy}>Your details are used only to reply. Web3Forms delivers your email. WhatsApp is optional.</p>
            </fieldset>

            {!web3FormsKey && status === "idle" && <p className={styles.notice} role="status">Email sending is not configured yet. You can still contact us by WhatsApp or email.</p>}
            {status === "sending" && <p className={styles.notice} role="status">Sending your enquiry…</p>}
            {showFollowUp && <div className={styles.followUp} role="status">
              {status === "success" && <p>Your enquiry has been emailed. To send it on WhatsApp too, tap the button and press Send.</p>}
              {status === "error" && <p>We couldn&apos;t email your enquiry. Your text is still here. Try again, or use WhatsApp or email.</p>}
              {status === "unavailable" && <p>Email sending is not configured yet. Your text is still here. Use WhatsApp or email.</p>}
              <div className={styles.followUpActions}>
                <a href={whatsappEnquiry} target="_blank" rel="noopener noreferrer"><ContactMethodIcon kind="whatsapp" />Send on WhatsApp</a>
                {status !== "success" && <a href={`mailto:${emailAddress}`}><ContactMethodIcon kind="email" />Email us instead</a>}
                <button type="button" onClick={startNewEnquiry}>Start a new enquiry</button>
              </div>
            </div>}
          </form>
        </div>
      </section>
  );
}
