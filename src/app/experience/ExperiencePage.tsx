"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Footer from "@/components/Footer";

gsap.registerPlugin(ScrollTrigger);

const processSteps = [
  { num: "01", title: "Enquire", desc: "Fill in my contact form or drop a WhatsApp. I'll respond within 24 hours to learn about your vision, date, and venue." },
  { num: "02", title: "Connection Call", desc: "A relaxed 30-minute video call where we talk about your day, your personalities, and how you envision your photographs." },
  { num: "03", title: "Booking", desc: "To hold your date, a 30% deposit secures your booking. I take only 2–3 weddings per month to ensure complete dedication." },
  { num: "04", title: "Pre-Wedding Session", desc: "An engagement or pre-wedding shoot together so you're fully comfortable in front of my camera before the big day." },
  { num: "05", title: "Your Day", desc: "I arrive early, stay present, and document every moment — from quiet getting-ready scenes to the final dance." },
  { num: "06", title: "Gallery Delivery", desc: "Your hand-edited gallery is delivered within 6–8 weeks via a private online gallery. Fine art albums take 10–12 weeks." },
];

const faqs = [
  { q: "How far in advance should I book?", a: "I recommend booking 8–12 months ahead for weddings, especially for peak season (Oct–Feb). For other events, 1–3 months is usually sufficient." },
  { q: "Do you travel for destination weddings?", a: "Absolutely. I've shot across India and internationally — Bali, Dubai, Thailand, Italy. Travel costs are quoted separately." },
  { q: "How many images will we receive?", a: "Depends on your package — typically 400–1200+ fully edited, hand-culled images. I don't deliver quantity over quality." },
  { q: "What editing style do you use?", a: "My signature style is warm, cinematic, and film-inspired — timeless tones that won't feel dated in 20 years." },
  { q: "Do you offer albums?", a: "Yes. I partner with premium Italian album studios for fine art heirloom albums that are built to last generations." },
  { q: "Can we meet before booking?", a: "Always. I insist on it. The connection we build before your wedding translates directly into the quality of your images." },
];

const testimonials = [
  { quote: "From first enquiry to gallery delivery — every interaction with Aanya was exceptional. The images are breathtaking works of art.", couple: "Nisha & Karthik", event: "Beach Wedding, Goa" },
  { quote: "Aanya made us feel so at ease. She's not just a photographer — she's a storyteller, an artist, and a kind soul.", couple: "Simran & Aman", event: "Palace Wedding, Jaipur" },
  { quote: "Our gallery arrived and I cried for an hour. Every single image is perfect. We will treasure these forever.", couple: "Divya & Rahul", event: "Garden Wedding, Coorg" },
];

export default function ExperiencePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const processRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".exp-hero-line",
        { yPercent: 110 },
        { yPercent: 0, duration: 1.2, stagger: 0.1, ease: "power4.out", delay: 0.3 }
      );
      gsap.fromTo(".process-step",
        { opacity: 0, x: -30 },
        {
          opacity: 1, x: 0, duration: 0.7, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: processRef.current, start: "top 75%" },
        }
      );
      gsap.fromTo(".testimonial-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: ".testimonials-grid", start: "top 75%" },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* HERO */}
      <section style={{ position: "relative", height: "80vh", background: "#0D0D0D", overflow: "hidden" }}>
        <Image src="/wedding_rituals_1778094892281.png" alt="Wedding rituals — the experience" fill priority style={{ objectFit: "cover", opacity: 0.45 }} sizes="100vw" />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(13,13,13,0.5), rgba(13,13,13,0.8))" }} />
        <div className="section-padding" style={{ position: "relative", zIndex: 10, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 clamp(1.5rem,8vw,10rem) 6rem" }}>
          {["The", "Experience."].map((line, i) => (
            <div key={i} className="text-reveal-wrapper">
              <div className="exp-hero-line hero-line" style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(3.5rem,10vw,9rem)", fontWeight: 300, color: "#FAF7F2", lineHeight: 1.0, fontStyle: i === 1 ? "italic" : "normal" }}>
                {line}
              </div>
            </div>
          ))}
          <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.9rem", color: "rgba(250,247,242,0.55)", marginTop: "1.5rem", letterSpacing: "0.05em", maxWidth: "480px", lineHeight: 1.8 }}>
            What it feels like to work with Aanya Mehta Photography — from first hello to final gallery.
          </p>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section-padding" style={{ background: "#FAF7F2", padding: "clamp(5rem,10vw,9rem) clamp(1.5rem,8vw,12rem)" }}>
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <p className="section-label" style={{ justifyContent: "center", marginBottom: "1.5rem" }}>How It Works</p>
          <h2 className="heading-display" style={{ fontSize: "clamp(2.5rem,5vw,4rem)" }}>
            Your Journey <em className="heading-italic" style={{ color: "#8B7355" }}>With Me</em>
          </h2>
        </div>
        <div ref={processRef} className="stack-mobile" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "3rem" }}>
          {processSteps.map((step) => (
            <div key={step.num} className="process-step" style={{ opacity: 0 }}>
              <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "4rem", fontWeight: 300, color: "rgba(201,169,110,0.3)", lineHeight: 1, marginBottom: "1rem" }}>{step.num}</div>
              <h3 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.6rem", fontWeight: 400, marginBottom: "0.8rem", color: "#1C1C1E" }}>{step.title}</h3>
              <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.85rem", lineHeight: 1.9, color: "#5A5A5A" }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* IMMERSIVE IMAGE BREAK */}
      <section style={{ position: "relative", height: "60vh", overflow: "hidden" }}>
        <Image src="/couple_candid_1778094869105.png" alt="Candid wedding moment — pure joy" fill style={{ objectFit: "cover" }} sizes="100vw" />
        <div style={{ position: "absolute", inset: 0, background: "rgba(13,13,13,0.45)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <blockquote style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(1.5rem,4vw,3rem)", fontStyle: "italic", color: "#FAF7F2", textAlign: "center", maxWidth: "700px", lineHeight: 1.4, padding: "0 2rem" }}>
            &ldquo;I don&apos;t capture moments. I preserve feelings.&rdquo;
            <cite style={{ display: "block", fontFamily: "Manrope, sans-serif", fontSize: "0.7rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#C9A96E", marginTop: "1.5rem", fontStyle: "normal" }}>— Aanya Mehta</cite>
          </blockquote>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding" style={{ background: "#1C1C1E", padding: "clamp(5rem,10vw,9rem) clamp(1.5rem,8vw,12rem)" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <p className="section-label" style={{ justifyContent: "center", marginBottom: "1.5rem", color: "#C9A96E" }}>Questions</p>
          <h2 className="heading-display" style={{ fontSize: "clamp(2.5rem,5vw,4rem)", color: "#FAF7F2" }}>
            Frequently <em className="heading-italic" style={{ color: "#C9A96E" }}>Asked</em>
          </h2>
        </div>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              style={{ borderBottom: "1px solid rgba(201,169,110,0.2)", overflow: "hidden" }}
            >
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                style={{
                  width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center",
                  padding: "1.8rem 0", background: "none", border: "none", cursor: "none", textAlign: "left",
                }}
                aria-expanded={openFaq === i}
              >
                <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.2rem", color: "#FAF7F2", fontWeight: 400 }}>{faq.q}</span>
                <span style={{ color: "#C9A96E", fontSize: "1.3rem", transition: "transform 0.3s", transform: openFaq === i ? "rotate(45deg)" : "none", flexShrink: 0, marginLeft: "1rem" }}>+</span>
              </button>
              <div style={{ maxHeight: openFaq === i ? "300px" : "0", overflow: "hidden", transition: "all 0.4s cubic-bezier(0.25,0.46,0.45,0.94)" }}>
                <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.88rem", lineHeight: 1.9, color: "rgba(250,247,242,0.6)", paddingBottom: "1.8rem" }}>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding" style={{ background: "#F5EFE6", padding: "clamp(5rem,10vw,9rem) clamp(1.5rem,8vw,12rem)" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <p className="section-label" style={{ justifyContent: "center", marginBottom: "1.5rem" }}>Client Love</p>
          <h2 className="heading-display" style={{ fontSize: "clamp(2.5rem,5vw,4rem)" }}>
            Words That <em className="heading-italic" style={{ color: "#8B7355" }}>Mean Everything</em>
          </h2>
        </div>
        <div className="testimonials-grid stack-mobile" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "3rem" }}>
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card" style={{ opacity: 0, padding: "2.5rem", background: "#FAF7F2", borderTop: "3px solid #C9A96E" }}>
              <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.4rem", fontStyle: "italic", lineHeight: 1.6, color: "#1C1C1E", marginBottom: "2rem" }}>&ldquo;{t.quote}&rdquo;</p>
              <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1rem", color: "#C9A96E" }}>{t.couple}</p>
              <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#8B7355", marginTop: "0.3rem" }}>{t.event}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding" style={{ background: "#0D0D0D", padding: "clamp(5rem,10vw,9rem) clamp(1.5rem,8vw,12rem)", textAlign: "center" }}>
        <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.65rem", letterSpacing: "0.4em", textTransform: "uppercase", color: "#C9A96E", marginBottom: "2rem" }}>— Start Your Journey</p>
        <h2 className="heading-display" style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(2.5rem,6vw,5rem)", fontWeight: 300, color: "#FAF7F2", marginBottom: "2.5rem", lineHeight: 1.1 }}>
          Ready to begin <em className="heading-italic">something beautiful?</em>
        </h2>
        <Link href="/contact" className="btn-luxury btn-luxury-dark"><span>Book a Consultation</span></Link>
      </section>

      <Footer />
    </>
  );
}
