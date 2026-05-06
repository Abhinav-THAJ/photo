"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Footer from "@/components/Footer";

gsap.registerPlugin(ScrollTrigger);

const categories = ["All", "Weddings", "Birthdays", "Farewells", "Portfolios"];

const allImages = [
  { src: "/hero_couple_1778094669320.png", alt: "Luxury Indian Wedding Couple", cat: "Weddings", size: "tall" },
  { src: "/bridal_portrait_1778094702971.png", alt: "Cinematic Bridal Portrait", cat: "Weddings", size: "normal" },
  { src: "/wedding_ceremony_1778094687126.png", alt: "Wedding Ceremony Mandap", cat: "Weddings", size: "normal" },
  { src: "/groom_portrait_1778094723932.png", alt: "Groom Editorial Portrait", cat: "Portfolios", size: "tall" },
  { src: "/couple_sunset_1778094739139.png", alt: "Couple at Golden Sunset", cat: "Weddings", size: "normal" },
  { src: "/wedding_venue_1778094757002.png", alt: "Luxury Wedding Venue", cat: "Weddings", size: "normal" },
  { src: "/wedding_details_1778094779844.png", alt: "Wedding Jewelry Details", cat: "Weddings", size: "normal" },
  { src: "/birthday_celebration_1778094798420.png", alt: "Luxury Birthday Party", cat: "Birthdays", size: "tall" },
  { src: "/photographer_working_1778094814088.png", alt: "Behind the Scenes", cat: "Portfolios", size: "normal" },
  { src: "/farewell_party_1778094837914.png", alt: "Farewell Celebration", cat: "Farewells", size: "normal" },
  { src: "/portfolio_shoot_1778094852074.png", alt: "Fashion Portfolio Shoot", cat: "Portfolios", size: "normal" },
  { src: "/couple_candid_1778094869105.png", alt: "Candid Wedding Moment", cat: "Weddings", size: "tall" },
  { src: "/wedding_rituals_1778094892281.png", alt: "Sacred Wedding Rituals", cat: "Weddings", size: "normal" },
  { src: "/black_white_couple_1778094907581.png", alt: "Black & White Couple Portrait", cat: "Weddings", size: "normal" },
  { src: "/about_hero_1778094922076.png", alt: "Creative Photographer Studio", cat: "Portfolios", size: "normal" },
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered = activeCategory === "All" ? allImages : allImages.filter((i) => i.cat === activeCategory);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".portfolio-hero-line",
        { yPercent: 110 },
        { yPercent: 0, duration: 1.2, stagger: 0.1, ease: "power4.out", delay: 0.3 }
      );
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!gridRef.current) return;
    gsap.fromTo(".grid-img-item",
      { opacity: 0, scale: 0.96, y: 30 },
      { opacity: 1, scale: 1, y: 0, duration: 0.7, stagger: 0.07, ease: "power3.out" }
    );
  }, [activeCategory]);

  // Lightbox close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") setLightboxImg(null); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <>
      {/* HERO */}
      <section style={{ position: "relative", height: "70vh", background: "#0D0D0D", overflow: "hidden" }}>
        <Image src="/black_white_couple_1778094907581.png" alt="Portfolio hero — black and white wedding photography" fill priority style={{ objectFit: "cover", opacity: 0.45 }} sizes="100vw" />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(13,13,13,0.4), rgba(13,13,13,0.75))" }} />
        <div style={{ position: "relative", zIndex: 10, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 clamp(1.5rem,8vw,10rem) 6rem" }}>
          {["The", "Portfolio."].map((line, i) => (
            <div key={i} className="text-reveal-wrapper">
              <div className="portfolio-hero-line" style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(3.5rem,10vw,9rem)", fontWeight: 300, color: "#FAF7F2", lineHeight: 1.0, letterSpacing: "-0.02em", fontStyle: i === 1 ? "italic" : "normal" }}>
                {line}
              </div>
            </div>
          ))}
          <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.8rem", color: "rgba(250,247,242,0.5)", letterSpacing: "0.2em", textTransform: "uppercase", marginTop: "1.5rem" }}>
            {allImages.length} Stories — Weddings · Birthdays · Farewells · Portfolios
          </p>
        </div>
      </section>

      {/* FILTER TABS */}
      <section style={{ background: "#FAF7F2", padding: "3rem clamp(1.5rem,5vw,6rem)", borderBottom: "1px solid rgba(201,169,110,0.2)", position: "sticky", top: "0", zIndex: 100 }}>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", alignItems: "center" }}>
          <span style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.65rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#C9A96E", marginRight: "1rem" }}>Filter</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                fontFamily: "Manrope, sans-serif",
                fontSize: "0.72rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                padding: "0.5rem 1.4rem",
                border: "1px solid",
                borderColor: activeCategory === cat ? "#1C1C1E" : "rgba(28,28,30,0.2)",
                background: activeCategory === cat ? "#1C1C1E" : "transparent",
                color: activeCategory === cat ? "#FAF7F2" : "#5A5A5A",
                cursor: "none",
                transition: "all 0.3s cubic-bezier(0.25,0.46,0.45,0.94)",
              }}
            >
              {cat}
            </button>
          ))}
          <span style={{ marginLeft: "auto", fontFamily: "Manrope, sans-serif", fontSize: "0.7rem", color: "#8B7355" }}>
            {filtered.length} {filtered.length === 1 ? "image" : "images"}
          </span>
        </div>
      </section>

      {/* MASONRY GALLERY */}
      <section style={{ padding: "3rem clamp(1rem,3vw,2.5rem)", background: "#FAF7F2" }}>
        <div ref={gridRef} className="masonry-grid" style={{ columnGap: "0.75rem" }}>
          {filtered.map((img, i) => (
            <div
              key={`${img.src}-${i}`}
              className="masonry-item grid-img-item img-hover-zoom"
              style={{ position: "relative", overflow: "hidden", cursor: "none", opacity: 0 }}
              onClick={() => setLightboxImg(img.src)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={800}
                height={img.size === "tall" ? 1100 : 700}
                style={{ width: "100%", height: "auto", display: "block" }}
              />
              {/* Hover overlay */}
              <div
                style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(to top, rgba(13,13,13,0.75) 0%, transparent 50%)",
                  opacity: 0, transition: "opacity 0.4s",
                  display: "flex", alignItems: "flex-end", padding: "1.5rem",
                }}
                className="img-hover-overlay"
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0"; }}
              >
                <div>
                  <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.1rem", color: "#FAF7F2", fontStyle: "italic" }}>{img.alt}</p>
                  <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.6rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#C9A96E", marginTop: "0.2rem" }}>{img.cat}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "#1C1C1E", padding: "6rem clamp(1.5rem,8vw,12rem)", textAlign: "center" }}>
        <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.65rem", letterSpacing: "0.4em", textTransform: "uppercase", color: "#C9A96E", marginBottom: "2rem" }}>— Ready to Begin?</p>
        <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(2.5rem,6vw,5rem)", fontWeight: 300, color: "#FAF7F2", marginBottom: "2.5rem", lineHeight: 1.1 }}>
          Your story deserves<br /><em style={{ fontStyle: "italic" }}>this kind of beauty.</em>
        </h2>
        <Link href="/contact" className="btn-luxury btn-luxury-dark"><span>Book Your Session</span></Link>
      </section>

      {/* LIGHTBOX */}
      {lightboxImg && (
        <div
          className="lightbox-overlay"
          onClick={() => setLightboxImg(null)}
          style={{ cursor: "none" }}
        >
          <button
            onClick={() => setLightboxImg(null)}
            style={{ position: "absolute", top: "2rem", right: "2rem", background: "none", border: "none", color: "#FAF7F2", fontSize: "2rem", cursor: "none", zIndex: 10 }}
            aria-label="Close lightbox"
          >
            ✕
          </button>
          <div style={{ position: "relative", maxWidth: "90vw", maxHeight: "90vh", width: "auto" }} onClick={(e) => e.stopPropagation()}>
            <Image src={lightboxImg} alt="Full size portfolio image" width={1400} height={900} style={{ maxWidth: "90vw", maxHeight: "90vh", objectFit: "contain", display: "block" }} />
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
