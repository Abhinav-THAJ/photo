"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Footer from "@/components/Footer";

gsap.registerPlugin(ScrollTrigger);

const galleryImages = [
  { src: "/hero_couple_1778094669320.png", alt: "Luxury Indian Wedding Couple" },
  { src: "/bridal_portrait_1778094702971.png", alt: "Cinematic Bridal Portrait" },
  { src: "/wedding_ceremony_1778094687126.png", alt: "Wedding Ceremony" },
  { src: "/groom_portrait_1778094723932.png", alt: "Groom Editorial Portrait" },
  { src: "/couple_sunset_1778094739139.png", alt: "Sunset Couple Photography" },
  { src: "/wedding_rituals_1778094892281.png", alt: "Wedding Rituals" },
  { src: "/black_white_couple_1778094907581.png", alt: "Black & White Couple" },
  { src: "/wedding_details_1778094779844.png", alt: "Wedding Details" },
  { src: "/couple_candid_1778094869105.png", alt: "Candid Couple Moment" },
];

const services = [
  { title: "Weddings", desc: "Cinematic storytelling of your most sacred day", img: "/wedding_ceremony_1778094687126.png", href: "/services" },
  { title: "Birthdays", desc: "Joyful moments preserved with artistic care", img: "/birthday_celebration_1778094798420.png", href: "/services" },
  { title: "Farewells", desc: "Emotional celebrations captured forever", img: "/farewell_party_1778094837914.png", href: "/services" },
  { title: "Portfolios", desc: "Editorial shoots for the modern creative", img: "/portfolio_shoot_1778094852074.png", href: "/services" },
];

const testimonials = [
  { quote: "Aanya captured every emotion, every glance — images that made us cry happy tears all over again.", couple: "Priya & Rohan", event: "Winter Wedding, Udaipur" },
  { quote: "The most cinematic, breathtaking gallery we have ever seen. Every frame is a work of art.", couple: "Meera & Arjun", event: "Royal Wedding, Jaipur" },
  { quote: "Beyond photography — it was pure storytelling. We relive our wedding every time we look at these.", couple: "Kavya & Vikram", event: "Garden Wedding, Mumbai" },
];

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const heroParallax = useTransform(scrollY, [0, 600], [0, 120]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero text reveal
      gsap.fromTo(".hero-line",
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.2, stagger: 0.12, ease: "power4.out", delay: 2.2 }
      );
      gsap.fromTo(".hero-sub",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, delay: 2.8, ease: "power3.out" }
      );
      gsap.fromTo(".hero-cta",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, delay: 3.1, ease: "power3.out" }
      );
      gsap.fromTo(".scroll-indicator",
        { opacity: 0 },
        { opacity: 1, duration: 1, delay: 3.5, ease: "power2.out" }
      );

      // Stats counter
      gsap.from(".stat-num", {
        textContent: 0,
        duration: 2,
        ease: "power2.out",
        snap: { textContent: 1 },
        scrollTrigger: { trigger: statsRef.current, start: "top 75%" },
      });

      // Gallery items stagger
      gsap.fromTo(".gallery-item",
        { opacity: 0, y: 60, scale: 0.96 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.9, stagger: 0.1, ease: "power3.out",
          scrollTrigger: { trigger: galleryRef.current, start: "top 75%" },
        }
      );

      // Section reveals
      gsap.utils.toArray(".reveal-section").forEach((el) => {
        gsap.fromTo(el as Element,
          { opacity: 0, y: 50 },
          {
            opacity: 1, y: 0, duration: 1, ease: "power3.out",
            scrollTrigger: { trigger: el as Element, start: "top 80%" },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* ===== HERO ===== */}
      <section
        ref={heroRef}
        style={{ position: "relative", height: "100vh", overflow: "hidden", background: "#0D0D0D" }}
        aria-label="Hero section"
      >
        <motion.div
          ref={heroImgRef}
          style={{ position: "absolute", inset: 0, y: heroParallax }}
        >
          <Image
            src="/hero_couple_1778094669320.png"
            alt="Luxury Indian wedding couple — Aanya Mehta Photography"
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover", opacity: 0.75 }}
          />
        </motion.div>

        {/* Dark gradient overlays */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(13,13,13,0.5) 0%, rgba(13,13,13,0.1) 40%, rgba(13,13,13,0.7) 100%)" }} />

        {/* Hero Content */}
        <div style={{ position: "relative", zIndex: 10, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 clamp(1.5rem,5vw,6rem) 8rem" }}>
          <div style={{ overflow: "hidden", marginBottom: "0.5rem" }}>
            <p className="hero-sub section-label" style={{ marginBottom: "1.5rem", color: "#C9A96E", opacity: 0 }}>
              Luxury Wedding Photography
            </p>
          </div>
          {["Every love story", "deserves to be", "a masterpiece."].map((line, i) => (
            <div key={i} className="text-reveal-wrapper">
              <h1
                className="hero-line"
                style={{
                  fontFamily: "Cormorant Garamond, serif",
                  fontSize: "clamp(2.8rem, 8vw, 7.5rem)",
                  fontWeight: 300,
                  lineHeight: 1.0,
                  color: "#FAF7F2",
                  letterSpacing: "-0.02em",
                  opacity: 0,
                  fontStyle: i === 2 ? "italic" : "normal",
                }}
              >
                {line}
              </h1>
            </div>
          ))}
          <div className="hero-cta" style={{ display: "flex", gap: "1.5rem", marginTop: "3rem", flexWrap: "wrap", opacity: 0 }}>
            <Link href="/portfolio" className="btn-luxury btn-luxury-dark"><span>View Portfolio</span></Link>
            <Link href="/contact" className="btn-luxury" style={{ borderColor: "rgba(250,247,242,0.3)", color: "#FAF7F2", background: "transparent" }}><span>Book a Session</span></Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator" style={{ opacity: 0 }} aria-hidden="true">
          <span style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.6rem", letterSpacing: "0.3em", color: "rgba(250,247,242,0.5)", textTransform: "uppercase" }}>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* ===== MARQUEE ===== */}
      <section style={{ background: "#0D0D0D", padding: "1.5rem 0", borderTop: "1px solid rgba(201,169,110,0.15)", borderBottom: "1px solid rgba(201,169,110,0.15)", overflow: "hidden" }} aria-hidden="true">
        <div ref={marqueeRef} className="marquee-track">
          {[...Array(2)].map((_, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "3rem", paddingRight: "3rem", whiteSpace: "nowrap" }}>
              {["Weddings", "✦", "Portraits", "✦", "Birthday Parties", "✦", "Farewells", "✦", "Portfolio Shoots", "✦", "Cinematic Storytelling", "✦"].map((t, j) => (
                <span key={j} style={{ fontFamily: j % 2 === 1 ? "serif" : "Cormorant Garamond, serif", fontSize: j % 2 === 1 ? "0.8rem" : "1.1rem", color: j % 2 === 1 ? "#C9A96E" : "rgba(250,247,242,0.6)", letterSpacing: "0.2em", fontStyle: j % 2 === 0 ? "italic" : "normal" }}>{t}</span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ===== INTRO ===== */}
      <section className="reveal-section section-padding stack-mobile" style={{ padding: "clamp(5rem,12vw,10rem) clamp(1.5rem,8vw,12rem)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem", alignItems: "center" }}>
        <div>
          <p className="section-label" style={{ marginBottom: "2rem" }}>About the Artist</p>
          <h2 className="heading-display" style={{ fontSize: "clamp(2.5rem,5vw,4.5rem)", marginBottom: "2rem" }}>
            Where Art Meets
            <br /><em className="heading-italic" style={{ color: "#8B7355" }}>Emotion</em>
          </h2>
          <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "1rem", lineHeight: 1.9, color: "#5A5A5A", marginBottom: "2rem" }}>
            I am Aanya Mehta — a luxury wedding photographer based in Mumbai. I believe that every wedding is a cinematic story waiting to be told. With an editorial eye and a documentary heart, I capture the raw, unscripted moments that become your most treasured memories.
          </p>
          <Link href="/about" className="btn-luxury"><span>Discover My Story</span></Link>
        </div>
        <div className="img-hover-zoom" style={{ position: "relative", aspectRatio: "3/4", borderRadius: "2px" }}>
          <Image src="/about_hero_1778094922076.png" alt="Aanya Mehta — Luxury Wedding Photographer" fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 50vw" />
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section ref={statsRef} className="section-padding" style={{ background: "#1C1C1E", padding: "5rem clamp(1.5rem,8vw,10rem)" }}>
        <div className="stack-mobile" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "2rem", textAlign: "center" }}>
          {[
            { num: "320", suffix: "+", label: "Weddings Captured" },
            { num: "8", suffix: " yrs", label: "Of Artistry" },
            { num: "15", suffix: "+", label: "Cities Across India" },
            { num: "98", suffix: "%", label: "Clients Overjoyed" },
          ].map((s) => (
            <div key={s.label}>
              <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(3rem,6vw,5rem)", fontWeight: 300, color: "#FAF7F2", lineHeight: 1 }}>
                <span className="stat-num">{s.num}</span>{s.suffix}
              </div>
              <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#C9A96E", marginTop: "0.5rem" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== GALLERY GRID ===== */}
      <section className="section-padding" style={{ padding: "clamp(5rem,10vw,9rem) clamp(1rem,4vw,3rem)" }}>
        <div className="reveal-section" style={{ textAlign: "center", marginBottom: "4rem" }}>
          <p className="section-label" style={{ justifyContent: "center", marginBottom: "1.5rem" }}>Featured Work</p>
          <h2 className="heading-display" style={{ fontSize: "clamp(2.5rem,5vw,4rem)" }}>
            A Glimpse Into <em className="heading-italic" style={{ color: "#8B7355" }}>Stories</em>
          </h2>
        </div>
        <div ref={galleryRef} className="masonry-grid">
          {galleryImages.map((img, i) => (
            <div key={i} className="masonry-item gallery-item img-hover-zoom" style={{ position: "relative", borderRadius: "2px", overflow: "hidden", opacity: 0 }}>
              <Image src={img.src} alt={img.alt} width={800} height={i % 3 === 0 ? 1000 : 700} style={{ width: "100%", height: "auto", display: "block" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,13,13,0.5) 0%, transparent 50%)", opacity: 0, transition: "opacity 0.4s" }} className="gallery-overlay" />
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "3.5rem" }}>
          <Link href="/portfolio" className="btn-luxury"><span>View Full Portfolio</span></Link>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="section-padding" style={{ background: "#F5EFE6", padding: "clamp(5rem,10vw,9rem) clamp(1.5rem,5vw,6rem)" }}>
        <div className="reveal-section" style={{ marginBottom: "4rem" }}>
          <p className="section-label" style={{ marginBottom: "1.5rem" }}>What I Offer</p>
          <h2 className="heading-display" style={{ fontSize: "clamp(2.5rem,5vw,4rem)" }}>Services</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "2rem" }}>
          {services.map((svc, i) => (
            <Link key={i} href={svc.href} style={{ textDecoration: "none" }}>
              <div className="reveal-section img-hover-zoom" style={{ position: "relative", overflow: "hidden", aspectRatio: "3/4", borderRadius: "2px", cursor: "none" }}>
                <Image src={svc.img} alt={svc.title} fill style={{ objectFit: "cover" }} sizes="(max-width:768px) 100vw, 25vw" />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,13,13,0.85) 0%, transparent 55%)" }} />
                <div style={{ position: "absolute", bottom: "2rem", left: "1.5rem", right: "1.5rem" }}>
                  <h3 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.8rem", fontWeight: 400, color: "#FAF7F2", marginBottom: "0.4rem" }}>{svc.title}</h3>
                  <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.75rem", color: "rgba(250,247,242,0.7)", letterSpacing: "0.05em" }}>{svc.desc}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== FEATURED STORY ===== */}
      <section className="reveal-section section-padding stack-mobile" style={{ padding: "clamp(5rem,10vw,9rem) clamp(1.5rem,8vw,12rem)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
        <div style={{ position: "relative" }}>
          <div className="img-hover-zoom" style={{ aspectRatio: "4/5", position: "relative" }}>
            <Image src="/couple_sunset_1778094739139.png" alt="Featured wedding story — sunset couple portrait" fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 50vw" />
          </div>
          <div className="hide-mobile" style={{ position: "absolute", bottom: "-2rem", right: "-2rem", background: "#1C1C1E", padding: "1.5rem 2rem", zIndex: 10 }}>
            <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.1rem", fontStyle: "italic", color: "#FAF7F2" }}>Priya &amp; Rohan</p>
            <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#C9A96E", marginTop: "0.3rem" }}>Udaipur, 2024</p>
          </div>
        </div>
        <div>
          <p className="section-label" style={{ marginBottom: "2rem" }}>Featured Story</p>
          <h2 className="heading-display" style={{ fontSize: "clamp(2rem,4vw,3.5rem)", marginBottom: "1.5rem" }}>
            A Palace Romance
            <br /><em className="heading-italic" style={{ color: "#8B7355" }}>at Golden Hour</em>
          </h2>
          <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.95rem", lineHeight: 1.9, color: "#5A5A5A", marginBottom: "2.5rem" }}>
            Priya and Rohan chose the historic Taj Lake Palace in Udaipur for their three-day celebration. Every frame tells a story of two souls choosing each other — captured in soft golden light, stolen glances, and moments of pure joy.
          </p>
          <Link href="/portfolio" className="btn-luxury"><span>View Their Story</span></Link>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section-padding" style={{ background: "#0D0D0D", padding: "clamp(5rem,10vw,9rem) clamp(1.5rem,8vw,12rem)" }}>
        <div className="reveal-section" style={{ textAlign: "center", marginBottom: "4rem" }}>
          <p className="section-label" style={{ justifyContent: "center", marginBottom: "1.5rem", color: "#C9A96E" }}>Kind Words</p>
          <h2 className="heading-display" style={{ fontSize: "clamp(2.5rem,5vw,4rem)", color: "#FAF7F2" }}>
            What Couples <em className="heading-italic" style={{ color: "#C9A96E" }}>Say</em>
          </h2>
        </div>
        <div className="stack-mobile" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "3rem" }}>
          {testimonials.map((t, i) => (
            <div key={i} className="reveal-section" style={{ borderTop: "1px solid rgba(201,169,110,0.3)", paddingTop: "2rem" }}>
              <p className="testimonial-quote" style={{ color: "#FAF7F2", marginBottom: "2rem" }}>&ldquo;{t.quote}&rdquo;</p>
              <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1rem", color: "#C9A96E" }}>{t.couple}</p>
              <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(250,247,242,0.4)", marginTop: "0.3rem" }}>{t.event}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
