"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Footer from "@/components/Footer";

gsap.registerPlugin(ScrollTrigger);

const weddingPackages = [
  { name: "Intimate", price: "₹ 75,000", features: ["6 hours coverage", "1 photographer", "400+ edited images", "Online gallery", "Print release"] },
  { name: "Signature", price: "₹ 1,25,000", features: ["Full day coverage", "2 photographers", "700+ edited images", "Premium album", "Online gallery", "Engagement session"], highlight: true },
  { name: "Cinematic", price: "₹ 2,00,000", features: ["3-day coverage", "2 photographers + assistant", "1200+ edited images", "Fine art album", "Film portraits", "Destination included"] },
];

const otherServices = [
  {
    title: "Birthday Parties",
    subtitle: "Celebrate Every Chapter",
    desc: "From intimate milestone birthdays to lavish celebrations — I capture the laughter, the love, and the moments that make each birthday unforgettable.",
    img: "/birthday_celebration_1778094798420.png",
    includes: ["3–6 hours coverage", "300+ edited images", "Candid & posed portraits", "Online gallery"],
  },
  {
    title: "Farewell Coverage",
    subtitle: "Beautiful Goodbyes",
    desc: "Farewells carry some of the most authentic emotions — bittersweet joy, deep bonds, and the excitement of new beginnings. I document it all.",
    img: "/farewell_party_1778094837914.png",
    includes: ["2–4 hours coverage", "200+ edited images", "Group & candid shots", "Online gallery"],
  },
  {
    title: "Portfolio Shoots",
    subtitle: "Your Editorial Vision",
    desc: "Actors, models, artists, entrepreneurs — I create editorial-quality portfolio images that speak your aesthetic and elevate your professional presence.",
    img: "/portfolio_shoot_1778094852074.png",
    includes: ["Half/full day studio shoot", "150+ edited selects", "Multiple looks & sets", "Commercial license"],
  },
];

export default function ServicesPage() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".services-hero-line",
        { yPercent: 110 },
        { yPercent: 0, duration: 1.2, stagger: 0.1, ease: "power4.out", delay: 0.3 }
      );
      gsap.fromTo(".pkg-card",
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out",
          scrollTrigger: { trigger: ".packages-grid", start: "top 75%" },
        }
      );
      gsap.utils.toArray(".other-svc-row").forEach((el) => {
        gsap.fromTo(el as Element,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el as Element, start: "top 78%" } }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* HERO — Wedding Photography dominates */}
      <section style={{ position: "relative", height: "100vh", background: "#0D0D0D", overflow: "hidden" }}>
        <Image src="/couple_sunset_1778094739139.png" alt="Luxury wedding photography — cinematic couple at sunset" fill priority style={{ objectFit: "cover", opacity: 0.6 }} sizes="100vw" />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(13,13,13,0.85) 0%, rgba(13,13,13,0.2) 60%, rgba(13,13,13,0.6) 100%)" }} />
        <div className="section-padding" style={{ position: "relative", zIndex: 10, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 clamp(1.5rem,8vw,10rem)" }}>
          <p className="section-label" style={{ color: "#C9A96E", marginBottom: "2rem" }}>Our Craft</p>
          {["Wedding", "Photography", "& Beyond."].map((line, i) => (
            <div key={i} className="text-reveal-wrapper">
              <div className="services-hero-line hero-line" style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(3rem,9vw,8.5rem)", fontWeight: 300, color: "#FAF7F2", lineHeight: 1.0, letterSpacing: "-0.02em", fontStyle: i === 2 ? "italic" : "normal" }}>
                {line}
              </div>
            </div>
          ))}
          <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "1rem", color: "rgba(250,247,242,0.65)", maxWidth: "520px", lineHeight: 1.8, marginTop: "2rem" }}>
            From grand palace weddings to intimate celebrations — every occasion photographed with cinematic artistry and emotional intelligence.
          </p>
        </div>
        {/* Floating service pills */}
        <div className="hide-mobile" style={{ position: "absolute", bottom: "3rem", right: "clamp(1.5rem,6vw,6rem)", display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "flex-end" }}>
          {["Weddings", "Birthdays", "Farewells", "Portfolios"].map((s) => (
            <span key={s} style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", padding: "0.5rem 1.2rem", border: "1px solid rgba(201,169,110,0.4)", color: "rgba(250,247,242,0.7)" }}>
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* WEDDING PHOTOGRAPHY SECTION */}
      <section className="section-padding" style={{ background: "#FAF7F2", padding: "clamp(5rem,10vw,9rem) clamp(1.5rem,8vw,12rem)" }}>
        <div className="stack-mobile" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem", alignItems: "start", marginBottom: "6rem" }}>
          <div>
            <p className="section-label" style={{ marginBottom: "2rem" }}>Signature Service</p>
            <h2 className="heading-display" style={{ fontSize: "clamp(2.5rem,5vw,4rem)", marginBottom: "2rem" }}>
              Wedding<br /><em className="heading-italic" style={{ color: "#8B7355" }}>Photography</em>
            </h2>
            <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.95rem", lineHeight: 2, color: "#5A5A5A", marginBottom: "1.5rem" }}>
              Your wedding day unfolds once. I'm there before the first look and long after the last dance — capturing every whisper, every tear, every laugh with the sensitivity of a storyteller and the precision of an artist.
            </p>
            <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.95rem", lineHeight: 2, color: "#5A5A5A", marginBottom: "2.5rem" }}>
              My approach is quiet and unobtrusive. I build genuine connection with every couple so that on your wedding day, my camera becomes invisible — leaving only the raw, authentic story of you.
            </p>
            <div style={{ display: "flex", gap: "2rem", marginBottom: "1rem", flexWrap: "wrap" }}>
              {["Candid Documentary", "Editorial Portraits", "Film + Digital", "Destination Ready"].map((tag) => (
                <span key={tag} style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#C9A96E", borderBottom: "1px solid rgba(201,169,110,0.4)", paddingBottom: "0.2rem" }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="stack-mobile" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div className="img-hover-zoom" style={{ aspectRatio: "2/3", position: "relative" }}>
              <Image src="/bridal_portrait_1778094702971.png" alt="Bridal portrait" fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 25vw" />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div className="img-hover-zoom" style={{ aspectRatio: "1/1", position: "relative" }}>
                <Image src="/wedding_ceremony_1778094687126.png" alt="Wedding ceremony" fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 20vw" />
              </div>
              <div className="img-hover-zoom" style={{ aspectRatio: "1/1", position: "relative" }}>
                <Image src="/wedding_details_1778094779844.png" alt="Wedding details" fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 20vw" />
              </div>
            </div>
          </div>
        </div>

        {/* Packages */}
        <div style={{ marginTop: "3rem" }}>
          <h3 className="heading-display" style={{ fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 300, marginBottom: "3rem", textAlign: "center" }}>
            Wedding <em className="heading-italic">Packages</em>
          </h3>
          <div className="packages-grid stack-mobile" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.5rem" }}>
            {weddingPackages.map((pkg) => (
              <div
                key={pkg.name}
                className="pkg-card"
                style={{
                  padding: "3rem 2rem",
                  border: `1px solid ${pkg.highlight ? "#C9A96E" : "rgba(28,28,30,0.15)"}`,
                  background: pkg.highlight ? "#1C1C1E" : "transparent",
                  position: "relative",
                  opacity: 0,
                }}
              >
                {pkg.highlight && (
                  <span style={{ position: "absolute", top: "-0.7rem", left: "50%", transform: "translateX(-50%)", background: "#C9A96E", color: "#0D0D0D", fontFamily: "Manrope, sans-serif", fontSize: "0.6rem", letterSpacing: "0.2em", textTransform: "uppercase", padding: "0.3rem 1rem" }}>
                    Most Popular
                  </span>
                )}
                <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.4rem", fontStyle: "italic", color: pkg.highlight ? "#FAF7F2" : "#1C1C1E", marginBottom: "0.5rem" }}>{pkg.name}</p>
                <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "2.2rem", fontWeight: 300, color: pkg.highlight ? "#C9A96E" : "#1C1C1E", marginBottom: "2rem" }}>{pkg.price}</p>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.8rem", marginBottom: "2.5rem" }}>
                  {pkg.features.map((f) => (
                    <li key={f} style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.82rem", color: pkg.highlight ? "rgba(250,247,242,0.7)" : "#5A5A5A", display: "flex", alignItems: "center", gap: "0.7rem" }}>
                      <span style={{ color: "#C9A96E", fontSize: "0.6rem" }}>✦</span> {f}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className={`btn-luxury ${pkg.highlight ? "btn-luxury-dark" : ""}`} style={{ width: "100%", justifyContent: "center" }}>
                  <span>Enquire Now</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OTHER SERVICES */}
      <section className="section-padding" style={{ background: "#F5EFE6", padding: "clamp(5rem,10vw,9rem) clamp(1.5rem,8vw,12rem)" }}>
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <p className="section-label" style={{ justifyContent: "center", marginBottom: "1.5rem" }}>Every Celebration</p>
          <h2 className="heading-display" style={{ fontSize: "clamp(2.5rem,5vw,4rem)" }}>More Ways to <em className="heading-italic" style={{ color: "#8B7355" }}>Preserve the Magic</em></h2>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "5rem" }}>
          {otherServices.map((svc, i) => (
            <div key={svc.title} className="other-svc-row stack-mobile" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center", direction: i % 2 === 1 ? "rtl" : "ltr" }}>
              <div className="img-hover-zoom" style={{ position: "relative", aspectRatio: "4/3", direction: "ltr" }}>
                <Image src={svc.img} alt={svc.title} fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
              <div style={{ direction: "ltr" }}>
                <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.65rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#C9A96E", marginBottom: "1rem" }}>{svc.subtitle}</p>
                <h3 className="heading-display" style={{ fontSize: "clamp(2rem,4vw,3rem)", marginBottom: "1.5rem" }}>{svc.title}</h3>
                <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.95rem", lineHeight: 2, color: "#5A5A5A", marginBottom: "2rem" }}>{svc.desc}</p>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem", marginBottom: "2.5rem" }}>
                  {svc.includes.map((inc) => (
                    <li key={inc} style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.82rem", color: "#5A5A5A", display: "flex", alignItems: "center", gap: "0.7rem" }}>
                      <span style={{ color: "#C9A96E", fontSize: "0.6rem" }}>✦</span> {inc}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="btn-luxury"><span>Book {svc.title}</span></Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
