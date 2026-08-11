import { useState } from "react";
import { FaEnvelope, FaPhone, FaWhatsapp, FaLocationDot, FaPaperPlane } from "react-icons/fa6";
import { PROFILE } from "../data.js";

const encode = (data) =>
  Object.keys(data)
    .map((k) => encodeURIComponent(k) + "=" + encodeURIComponent(data[k]))
    .join("&");

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [note, setNote] = useState({ type: "", text: "" });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    setNote({ type: "", text: "Sending…" });
    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: encode({ "form-name": "contact", ...form }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("bad status");
        setNote({ type: "ok", text: "✓ Thanks! Your message has been sent — I'll reply soon." });
        setForm({ name: "", email: "", subject: "", message: "" });
      })
      .catch(() => {
        // fallback: open the user's email client so the message is never lost
        setNote({ type: "err", text: "Couldn't send from here (works once deployed on Netlify). Opening your email app…" });
        const subject = encodeURIComponent(form.subject || "Portfolio contact");
        const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
        window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      });
  };

  return (
    <section id="contact" className="section-pad">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Contact</span>
          <h2>
            Let's Build <span className="gradient-text">Something</span>
          </h2>
          <p>Have a project or opportunity in mind? Drop a message and I'll get back to you soon.</p>
        </div>
        <div className="contact-grid">
          <div className="contact-info reveal">
            <a className="info-card" href={`mailto:${PROFILE.email}`}>
              <div className="ic"><FaEnvelope /></div>
              <div className="meta"><small>Email</small><span>{PROFILE.email}</span></div>
            </a>
            <a className="info-card" href={`tel:${PROFILE.phoneRaw}`}>
              <div className="ic"><FaPhone /></div>
              <div className="meta"><small>Phone</small><span>{PROFILE.phone}</span></div>
            </a>
            <a className="info-card" href={PROFILE.whatsapp} target="_blank" rel="noopener noreferrer">
              <div className="ic"><FaWhatsapp /></div>
              <div className="meta"><small>WhatsApp</small><span>Chat with me</span></div>
            </a>
            <div className="info-card">
              <div className="ic"><FaLocationDot /></div>
              <div className="meta"><small>Location</small><span>{PROFILE.location}</span></div>
            </div>
          </div>

          <form
            className="contact-form reveal"
            name="contact"
            method="POST"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            onSubmit={onSubmit}
          >
            <input type="hidden" name="form-name" value="contact" />
            <p style={{ display: "none" }}>
              <label>
                Don't fill this out: <input name="bot-field" onChange={onChange} />
              </label>
            </p>
            <div className="frow">
              <div className="field">
                <label htmlFor="name">Your Name</label>
                <input id="name" name="name" type="text" placeholder="John Doe" value={form.name} onChange={onChange} required />
              </div>
              <div className="field">
                <label htmlFor="email">Your Email</label>
                <input id="email" name="email" type="email" placeholder="john@email.com" value={form.email} onChange={onChange} required />
              </div>
            </div>
            <div className="field">
              <label htmlFor="subject">Subject</label>
              <input id="subject" name="subject" type="text" placeholder="Project inquiry" value={form.subject} onChange={onChange} />
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" placeholder="Tell me about your project..." value={form.message} onChange={onChange} required />
            </div>
            <button type="submit" className="btn btn-primary"><FaPaperPlane /> Send Message</button>
            {note.text && <div className={`form-note ${note.type}`} role="status">{note.text}</div>}
          </form>
        </div>
      </div>
    </section>
  );
}
