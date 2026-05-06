"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import Footer from "@/components/Footer";

gsap.registerPlugin(ScrollTrigger);

const timeline = [
  { year: "2016", title: "The Beginning", desc: "Started as a passionate hobbyist, photographing friends' weddings with borrowed gear and boundless curiosity." },
  { year: "2018", title: "Going Professional", desc: "Launched Aanya Mehta Photography after shooting 30+ weddings. Featured in Wedding Vows Magazine." },
  { year: "2020", title: "Editorial Recognition", desc: "Work published in Vogue India Weddings and Harper's Bazaar Bride. International inquiries began flooding in." },
  { year: "2022", title: "Cinematic Evolution", desc: "Added cinematic film-style photography and destination weddings. Shot across Udaipur, Goa, Jaipur, and Dubai." },
  { year: "2025", title: "Today", desc: "320+ weddings documented. A team of 4 creative storytellers. Available globally for dream weddings." },
];

const values = [
  { icon: "◈", title: "Authenticity", desc: "I capture who you truly are — not who you think you should be in photographs." },
  { icon: "◈", title: "Artistry", desc: "Every frame is composed with editorial precision and emotional intelligence." },
  { icon: "◈", title: "Presence", desc: "I disappear into the background so your moments unfold naturally and honestly." },
];

export default function AboutPage() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".about-hero-text div",
        { yPercent: 110 },
        { yPercent: 0, duration: 1.2, stagger: 0.12, ease: "power4.out", delay: 0.3 }
      );
      gsap.fromTo(".timeline-item",
        { opacity: 0, x: -40 },
        {
          opacity: 1, x: 0, duration: 0.8, stagger: 0.15, ease: "power3.out",
          scrollTrigger: { trigger: timelineRef.current, start: "top 75%" },
        }
      );
      gsap.fromTo(".value-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: ".values-section", start: "top 75%" },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* HERO */}
      <section style={{ position: "relative", height: "100vh", background: "#0D0D0D", overflow: "hidden" }}>
        <Image
          src="/about_hero_1778094922076.png"
          alt="Aanya Mehta — Wedding Photographer"
          fill
          priority
          style={{ objectFit: "cover", opacity: 0.5 }}
          sizes="100vw"
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(13,13,13,0.3), rgba(13,13,13,0.7))" }} />
        <div className="section-padding" style={{ position: "relative", zIndex: 10, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 clamp(1.5rem,8vw,10rem) 8rem" }}>
          <div className="about-hero-text">
            {["The Artist", "Behind", "The Lens."].map((line, i) => (
              <div key={i} className="text-reveal-wrapper">
                <div className="hero-line" style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(3rem,9vw,8rem)", fontWeight: 300, color: "#FAF7F2", lineHeight: 1.0, letterSpacing: "-0.02em", fontStyle: i === 2 ? "italic" : "normal" }}>
                  {line}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="section-padding stack-mobile" style={{ padding: "clamp(5rem,10vw,9rem) clamp(1.5rem,8vw,12rem)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem", alignItems: "start" }}>
        <div>
          <p className="section-label" style={{ marginBottom: "2rem" }}>Who I Am</p>
          <h2 className="heading-display" style={{ fontSize: "clamp(2rem,4vw,3.5rem)", marginBottom: "2rem" }}>
            I believe love stories deserve more than<em className="heading-italic" style={{ color: "#8B7355" }}> pretty pictures.</em>
          </h2>
        </div>
        <div>
          <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "1rem", lineHeight: 2, color: "#5A5A5A", marginBottom: "1.5rem" }}>
            I'm Aanya — a photographer, storyteller, and eternal romantic. Born and raised in Mumbai, I've always been drawn to the magic in ordinary moments: the way a bride's mother looks at her before the ceremony, the nervous laugh of a groom seeing his partner walk towards him.
          </p>
          <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "1rem", lineHeight: 2, color: "#5A5A5A" }}>
            My approach blends photojournalistic instincts with editorial artistry. I shoot on a mix of digital and film, because some moments deserve the permanence of silver halide crystals. I travel anywhere love takes me — from palace weddings in Rajasthan to intimate ceremonies in Tuscany.
          </p>
        </div>
      </section>

      {/* PORTRAIT + PHILOSOPHY */}
      <section className="section-padding stack-mobile" style={{ background: "#F5EFE6", padding: "clamp(5rem,10vw,9rem) clamp(1.5rem,8vw,12rem)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem", alignItems: "center" }} className="stack-mobile">
          <div className="img-hover-zoom" style={{ position: "relative", aspectRatio: "3/4" }}>
            <Image src="/photographer_working_1778094814088.png" alt="Aanya at work — capturing a wedding ceremony" fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 50vw" />
          </div>
          <div>
            <p className="section-label" style={{ marginBottom: "2rem" }}>My Philosophy</p>
            <h2 className="heading-display" style={{ fontSize: "clamp(2rem,4vw,3.5rem)", marginBottom: "2rem" }}>
              Photography is the art of <em className="heading-italic" style={{ color: "#8B7355" }}>frozen feeling.</em>
            </h2>
            <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.95rem", lineHeight: 2, color: "#5A5A5A", marginBottom: "2rem" }}>
              I don't just document weddings — I interpret them. Every couple has a unique visual language, and my job is to discover it before your wedding day and translate it into images that will make your grandchildren feel the electricity in the room.
            </p>
            <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.95rem", lineHeight: 2, color: "#5A5A5A" }}>
              I shoot with Nikon Z9 and Sony A7RV systems, alongside a Hasselblad 500CM for film. But the camera is only a tool — what matters is the connection, the trust, and the intention.
            </p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="values-section section-padding" style={{ padding: "clamp(5rem,10vw,9rem) clamp(1.5rem,8vw,12rem)" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <p className="section-label" style={{ justifyContent: "center", marginBottom: "1.5rem" }}>Core Values</p>
          <h2 className="heading-display" style={{ fontSize: "clamp(2.5rem,5vw,4rem)" }}>What Drives My Work</h2>
        </div>
        <div className="stack-mobile" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "3rem" }}>
          {values.map((v) => (
            <div key={v.title} className="value-card" style={{ padding: "2.5rem", border: "1px solid rgba(201,169,110,0.25)", opacity: 0 }}>
              <div style={{ fontSize: "1.5rem", color: "#C9A96E", marginBottom: "1.5rem" }}>{v.icon}</div>
              <h3 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.8rem", fontWeight: 400, marginBottom: "1rem" }}>{v.title}</h3>
              <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.85rem", lineHeight: 1.9, color: "#5A5A5A" }}>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <section className="section-padding" style={{ background: "#1C1C1E", padding: "clamp(5rem,10vw,9rem) clamp(1.5rem,8vw,12rem)" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <p className="section-label" style={{ justifyContent: "center", marginBottom: "1.5rem", color: "#C9A96E" }}>The Journey</p>
          <h2 className="heading-display" style={{ fontSize: "clamp(2.5rem,5vw,4rem)", color: "#FAF7F2" }}>Years of <em className="heading-italic" style={{ color: "#C9A96E" }}>Artistry</em></h2>
        </div>
        <div ref={timelineRef} style={{ maxWidth: "700px", margin: "0 auto" }}>
          {timeline.map((item, i) => (
            <div key={i} className="timeline-item" style={{ display: "grid", gridTemplateColumns: "80px 1fr", gap: "2rem", marginBottom: "3rem", opacity: 0 }}>
              <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.5rem", fontWeight: 300, color: "#C9A96E", paddingTop: "0.2rem" }}>{item.year}</div>
              <div style={{ borderLeft: "1px solid rgba(201,169,110,0.3)", paddingLeft: "2rem" }}>
                <h3 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.4rem", color: "#FAF7F2", marginBottom: "0.5rem" }}>{item.title}</h3>
                <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.85rem", lineHeight: 1.8, color: "rgba(250,247,242,0.55)" }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding" style={{ padding: "clamp(5rem,10vw,9rem) clamp(1.5rem,8vw,12rem)", textAlign: "center" }}>
        <p className="section-label" style={{ justifyContent: "center", marginBottom: "2rem" }}>Ready?</p>
        <h2 className="heading-display" style={{ fontSize: "clamp(2.5rem,5vw,4rem)", marginBottom: "2.5rem" }}>
          Let&apos;s tell your <em className="heading-italic" style={{ color: "#8B7355" }}>story together.</em>
        </h2>
        <Link href="/contact" className="btn-luxury"><span>Get in Touch</span></Link>
      </section>

      <Footer />
    </>
  );
}
