"use client";

import { useEffect, useState } from "react";
import { FiX, FiMail, FiSend } from "react-icons/fi";
import { contactMailto } from "@/data/profile";
import { lockScroll, unlockScroll } from "@/lib/scrollLock";

export default function ContactPopup({ isOpen, onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (isOpen) {
      setName("");
      setEmail("");
      setReason("");
      setStatus("idle");
      lockScroll("contact-popup");
    } else {
      unlockScroll("contact-popup");
    }
    return () => unlockScroll("contact-popup");
  }, [isOpen]);

  if (!isOpen) return null;

  const handleEmail = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message: reason }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.delivery === "mailto") {
        window.location.href = contactMailto({ name, email, message: reason });
        onClose();
        return;
      }
      if (res.ok && data.delivery === "email") {
        setStatus("sent");
        setTimeout(() => onClose(), 1600);
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  };

  const inputCls =
    "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[#ff6b1a]/50 transition-colors duration-200 text-sm";

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-[#0a0a0a] border border-white/10 rounded-3xl p-7 md:p-10 max-w-md w-full shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-white/30 hover:text-white transition-colors"
          type="button"
          aria-label="Close"
        >
          <FiX size={20} />
        </button>

        <div className="flex items-center gap-3 mb-6 mt-1">
          <div className="w-10 h-10 rounded-full bg-[#ff6b1a]/15 text-[#ff6b1a] flex items-center justify-center">
            <FiMail size={18} />
          </div>
          <div>
            <h3 className="text-white font-black tracking-tight text-lg">Email</h3>
            <p className="text-white/30 text-xs">Send a message</p>
          </div>
        </div>

        <form onSubmit={handleEmail} className="flex flex-col gap-3">
          <input
            className={inputCls}
            placeholder="Your name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className={inputCls}
            type="email"
            placeholder="email@example.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <textarea
            aria-label="Message"
            className={inputCls + " resize-none"}
            rows={4}
            placeholder="What would you like to discuss?"
            required
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
          <button
            type="submit"
            disabled={status === "sending" || status === "sent"}
            className="mt-2 w-full flex items-center justify-center gap-2 bg-[#ff6b1a] text-black font-bold py-3.5 rounded-full text-sm uppercase tracking-widest hover:bg-[#ff8c42] transition-colors disabled:opacity-60"
          >
            <FiSend size={14} />
            {status === "sending"
              ? "Sending…"
              : status === "sent"
                ? "Sent!"
                : status === "error"
                  ? "Try again"
                  : "Send Message"}
          </button>
          {status === "sent" && (
            <p className="text-[#ff6b1a]/80 text-xs text-center">Message delivered to your inbox.</p>
          )}
          {status === "error" && (
            <p className="text-red-400/80 text-xs text-center">Send failed. Check email settings.</p>
          )}
        </form>
      </div>
    </div>
  );
}
