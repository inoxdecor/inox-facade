"use client";
import { useRef, useState } from "react";
import "./contact-form.css";
export function ContactForm() {
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState(false);
  const pending = useRef(false);
  const popup = useRef<HTMLDialogElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending.current) return;
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form));
    if (data.website) return;
    pending.current = true; setSending(true); setError(false); setNotice("Sending your enquiry...");
    try {
      const response = await fetch("https://inoxdecor.com/api/facade-enquiries", {
        method: "POST", credentials: "omit", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json().catch(() => { throw new Error("Unable to send your enquiry right now. Please try again."); });
      if (!response.ok || !result.id) throw new Error(result.message || "Unable to send your enquiry. Please try again.");
      form.reset(); setNotice(result.message); popup.current?.showModal();
    } catch (error) {
      setError(true); setNotice(error instanceof Error ? error.message : "Unable to send your enquiry. Please try again.");
    } finally { pending.current = false; setSending(false); }
  }
  return (
    <>
    <form onSubmit={submit} className="contact-form" aria-describedby="facade-enquiry-status">
      <div className="facade-honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
      <div className="form-row">
        <label>
          Your name
          <input
            name="name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={120}
            placeholder="Name"
          />
        </label>
        <label>
          Email address
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            placeholder="you@studio.com"
          />
        </label>
      </div>
      <div className="form-row">
        <label>Phone / WhatsApp (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={30}/></label>
        <label>Project location (optional)<input name="loc" autoComplete="address-level2" maxLength={160}/></label>
      </div>
      <label>
        Project type
        <select name="type" required defaultValue="">
          <option value="" disabled>
            Select your project
          </option>
          <option>Residential</option>
          <option>Commercial</option>
          <option>Hospitality</option>
          <option>Retail</option>
          <option>Other</option>
        </select>
      </label>
      <label>
        A little about your project
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={4000}
          rows={3}
          placeholder="The space, the system, the possibilities…"
        />
      </label>
      <label className="facade-consent"><input type="checkbox" name="consent" required/>I agree that INOX may use these details to respond to my enquiry.</label>
      <div className="form-submit">
        <button className="button" type="submit" ref={button} disabled={sending}>
          {sending ? "Sending..." : "Start a conversation"}
        </button>
        <span>Our team will connect with you soon.</span>
      </div>
      <p id="facade-enquiry-status" role={error ? "alert" : "status"}>{notice}</p>
    </form>
    <dialog className="facade-enquiry-confirmation" ref={popup} aria-labelledby="facade-confirmation-title" aria-describedby="facade-confirmation-description" onClose={() => button.current?.focus({ preventScroll: true })}>
      <div className="facade-enquiry-confirmation-icon" aria-hidden="true">&#10003;</div>
      <h2 id="facade-confirmation-title">Thank you!</h2>
      <p id="facade-confirmation-description">Your enquiry has been saved.<br/>We'll connect with you soon.</p>
      <form method="dialog"><button type="submit" autoFocus>Done</button></form>
    </dialog>
    </>
  );
}
