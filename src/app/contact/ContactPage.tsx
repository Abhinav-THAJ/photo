"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { FiMail, FiMapPin } from "react-icons/fi";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", event: "", date: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".contact-hero-line",
        { yPercent: 110 },
        { yPercent: 0, duration: 1.2, stagger: 0.1, ease: "power4.out", delay: 0.3 }
      );
      gsap.fromTo(".contact-form-field",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power3.out", delay: 0.6 }
      );
    });
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* SPLIT HERO */}
      <section style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "100vh" }}>
        {/* Left — Image */}
        <div style={{ position: "relative", overflow: "hidden" }}>
          <Image
            src="/hero_couple_1778094669320.png"
            alt="Luxury Indian wedding couple — contact Aanya Mehta Photography"
            fill
            priority
            style={{ objectFit: "cover" }}
            sizes="50vw"
          />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(13,13,13,0.2), rgba(13,13,13,0.5))" }} />
          {/* Overlay text */}
          <div style={{ position: "absolute", bottom: "3rem", left: "3rem", right: "3rem" }}>
            <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(1.5rem,3vw,2.5rem)", fontStyle: "italic", color: "#FAF7F2", lineHeight: 1.3 }}>
              &ldquo;Every love story begins with a conversation.&rdquo;
            </p>
          </div>
        </div>

        {/* Right — Form */}
        <div style={{ background: "#FAF7F2", padding: "clamp(5rem,8vw,7rem) clamp(2rem,6vw,5rem)", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ marginBottom: "3rem" }}>
            {["Say", "Hello."].map((line, i) => (
              <div key={i} className="text-reveal-wrapper">
                <div className="contact-hero-line" style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(3rem,6vw,5rem)", fontWeight: 300, color: "#1C1C1E", lineHeight: 1.0, fontStyle: i === 1 ? "italic" : "normal" }}>
                  {line}
                </div>
              </div>
            ))}
            <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.85rem", color: "#5A5A5A", marginTop: "1rem", lineHeight: 1.8 }}>
              Tell me about your day and I&apos;ll get back to you within 24 hours.
            </p>
          </div>

          {submitted ? (
            <div style={{ padding: "3rem", border: "1px solid rgba(201,169,110,0.4)", textAlign: "center" }}>
              <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>✦</div>
              <h3 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.8rem", fontStyle: "italic", color: "#1C1C1E", marginBottom: "1rem" }}>Thank you, {form.name}!</h3>
              <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.85rem", color: "#5A5A5A", lineHeight: 1.8 }}>
                I&apos;ve received your message and will be in touch within 24 hours. Can&apos;t wait to hear about your special day!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
                <div className="contact-form-field" style={{ opacity: 0 }}>
                  <label className="luxury-label" htmlFor="contact-name">Your Name</label>
                  <input id="contact-name" className="luxury-input" type="text" placeholder="Full Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="contact-form-field" style={{ opacity: 0 }}>
                  <label className="luxury-label" htmlFor="contact-email">Email</label>
                  <input id="contact-email" className="luxury-input" type="email" placeholder="your@email.com" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
                <div className="contact-form-field" style={{ opacity: 0 }}>
                  <label className="luxury-label" htmlFor="contact-phone">Phone / WhatsApp</label>
                  <input id="contact-phone" className="luxury-input" type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div className="contact-form-field" style={{ opacity: 0 }}>
                  <label className="luxury-label" htmlFor="contact-event">Event Type</label>
                  <select id="contact-event" className="luxury-input" value={form.event} onChange={(e) => setForm({ ...form, event: e.target.value })} style={{ cursor: "none" }}>
                    <option value="">Select Event</option>
                    <option>Wedding Photography</option>
                    <option>Birthday Party</option>
                    <option>Farewell Coverage</option>
                    <option>Portfolio Shoot</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div className="contact-form-field" style={{ opacity: 0 }}>
                <label className="luxury-label" htmlFor="contact-date">Event Date</label>
                <input id="contact-date" className="luxury-input" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
              </div>
              <div className="contact-form-field" style={{ opacity: 0 }}>
                <label className="luxury-label" htmlFor="contact-message">Tell Me More</label>
                <textarea id="contact-message" className="luxury-input" placeholder="Share your vision, venue, and any special requests..." rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={{ resize: "none" }} />
              </div>
              <div className="contact-form-field" style={{ opacity: 0 }}>
                <button type="submit" className="btn-luxury" style={{ alignSelf: "flex-start" }}>
                  <span>Send My Enquiry</span>
                  <span style={{ color: "#C9A96E" }}>→</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* CONTACT CARDS */}
      <section style={{ background: "#1C1C1E", padding: "5rem clamp(1.5rem,8vw,12rem)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "2rem" }}>
          {[
            { icon: <FiMail size={22} />, label: "Email", value: "hello@aanyamehta.com", href: "mailto:hello@aanyamehta.com" },
            { icon: <FaWhatsapp size={22} />, label: "WhatsApp", value: "+91 98765 43210", href: "https://wa.me/919876543210" },
            { icon: <FaInstagram size={22} />, label: "Instagram", value: "@aanyamehtaphoto", href: "https://instagram.com" },
            { icon: <FiMapPin size={22} />, label: "Based in", value: "Mumbai, India", href: "#" },
          ].map((card) => (
            <a
              key={card.label}
              href={card.href}
              target={card.href.startsWith("http") ? "_blank" : undefined}
              rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
              style={{
                display: "flex", flexDirection: "column", gap: "0.8rem",
                padding: "2rem", border: "1px solid rgba(201,169,110,0.2)",
                textDecoration: "none",
                transition: "border-color 0.3s, background 0.3s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,169,110,0.6)";
                (e.currentTarget as HTMLElement).style.background = "rgba(201,169,110,0.05)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,169,110,0.2)";
                (e.currentTarget as HTMLElement).style.background = "transparent";
              }}
            >
              <span style={{ color: "#C9A96E" }}>{card.icon}</span>
              <span style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.6rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(250,247,242,0.4)" }}>{card.label}</span>
              <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.1rem", color: "#FAF7F2" }}>{card.value}</span>
            </a>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
