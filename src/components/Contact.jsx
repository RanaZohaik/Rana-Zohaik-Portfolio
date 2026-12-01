import { useState } from "react";
import { Check, Mail, Send } from "lucide-react";
import { RiGithubLine, RiLinkedinFill, RiWhatsappLine } from "react-icons/ri";
import { profile } from "../data/site";
import Reveal from "./Reveal";

const empty = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(""); // "" | "success" | "error"
  const [copied, setCopied] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  // Posts to FormSubmit. If that fails we say so and offer a mailto link instead of pretending it worked.
  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus("");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form, _subject: `Portfolio message from ${form.name}`, _template: "table" }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success !== "false" && data.success !== false) {
        setStatus("success");
        setForm(empty);
        setTimeout(() => setStatus(""), 6000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setSending(false);
    }
  };

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Portfolio inquiry from ${form.name || "your website"}`
  )}&body=${encodeURIComponent(form.message)}`;

  const links = [
    { icon: RiWhatsappLine, label: "WhatsApp", value: profile.phone, href: profile.whatsapp },
    { icon: RiLinkedinFill, label: "LinkedIn", value: profile.linkedinLabel, href: profile.linkedin },
    { icon: RiGithubLine, label: "GitHub", value: profile.githubLabel, href: profile.github },
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal className="section__head">
          <span className="eyebrow">Contact</span>
          <h2 className="title">
            Let's talk about your <em>next project.</em>
          </h2>
        </Reveal>

        <div className="contact">
          <Reveal className="contact__info glass">
            <p className="lead">
              Send a message and it lands straight in my inbox, or reach me on any of the channels below.
            </p>

            <ul className="contact__list">
              <li>
                <button type="button" className="contact__row" onClick={copyEmail}>
                  <span className="contact__icon">{copied ? <Check size={20} /> : <Mail size={20} />}</span>
                  <span>
                    <small>{copied ? "Copied to clipboard" : "Email (click to copy)"}</small>
                    <strong>{profile.email}</strong>
                  </span>
                </button>
              </li>
              {links.map(({ icon: Icon, label, value, href }) => (
                <li key={label}>
                  <a className="contact__row" href={href} target="_blank" rel="noreferrer">
                    <span className="contact__icon">
                      <Icon size={20} />
                    </span>
                    <span>
                      <small>{label}</small>
                      <strong>{value}</strong>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} as="form" className="contact__form glass" onSubmit={submit}>
            <label className="field">
              <span>Name</span>
              <input type="text" required placeholder="Your name" value={form.name} onChange={set("name")} />
            </label>
            <label className="field">
              <span>Email</span>
              <input type="email" required placeholder="you@example.com" value={form.email} onChange={set("email")} />
            </label>
            <label className="field field--grow">
              <span>Message</span>
              <textarea required rows={5} placeholder="Tell me about your project" value={form.message} onChange={set("message")} />
            </label>

            <button type="submit" className="btn btn--primary" disabled={sending}>
              {sending ? (
                "Sending..."
              ) : status === "success" ? (
                <>
                  <Check size={18} /> Message sent
                </>
              ) : (
                <>
                  Send message <Send size={17} />
                </>
              )}
            </button>

            {status === "error" && (
              <p className="contact__error" role="alert">
                Couldn't send right now. <a href={mailto}>Email me directly instead</a>.
              </p>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
