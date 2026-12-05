"use client";
import { useState } from "react";
import { contactMailto } from "@/data/profile";

const boxInput =
  "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[#ff6b1a]/60 transition-colors duration-300 text-sm";

/** Isolated client form — keeps /contact free of GSAP/WebGL. */
export default function ContactForm() {
  const [form, setForm] = useState({ name: "", contact: "", reason: "" });
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.contact,
          message: form.reason,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.delivery === "mailto") {
        window.location.href = contactMailto({
          name: form.name,
          email: form.contact,
          message: form.reason,
        });
        setForm({ name: "", contact: "", reason: "" });
        setStatus("idle");
        return;
      }
      if (res.ok && data.delivery === "email") {
        setForm({ name: "", contact: "", reason: "" });
        setStatus("sent");
        setTimeout(() => setStatus("idle"), 4000);
        return;
      }
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" aria-label="Contact form">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-name" className="text-[10px] text-white/60 tracking-[0.3em] uppercase">
          Name
        </label>
        <input
          id="contact-name"
          className={boxInput}
          type="text"
          placeholder="Your full name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-email" className="text-[10px] text-white/60 tracking-[0.3em] uppercase">
          Email
        </label>
        <input
          id="contact-email"
          className={boxInput}
          type="email"
          placeholder="email@example.com"
          required
          value={form.contact}
          onChange={(e) => setForm({ ...form, contact: e.target.value })}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-reason" className="text-[10px] text-white/60 tracking-[0.3em] uppercase">
          Message
        </label>
        <textarea
          id="contact-reason"
          className={`${boxInput} resize-none`}
          rows={4}
          placeholder="Tell me what you're working on…"
          required
          value={form.reason}
          onChange={(e) => setForm({ ...form, reason: e.target.value })}
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending" || status === "sent"}
        className="w-full font-bold py-4 rounded-full text-sm uppercase tracking-widest transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed bg-[#ff6b1a] text-black hover:bg-[#ff8c42]"
      >
        {status === "sending"
          ? "Sending…"
          : status === "sent"
            ? "Message sent"
            : status === "error"
              ? "Try again"
              : "Send Message"}
      </button>
      {status === "sent" && (
        <p className="text-[#ff6b1a]/80 text-xs text-center">Thanks — I’ll reply by email soon.</p>
      )}
      {status === "error" && (
        <p className="text-red-400/80 text-xs text-center">Couldn’t send. Please try again.</p>
      )}
    </form>
  );
}
