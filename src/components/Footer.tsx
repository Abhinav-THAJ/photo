"use client";

import Link from "next/link";
import { FiInstagram, FiMail, FiArrowRight } from "react-icons/fi";
import { FaPinterestP, FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer
      className="relative"
      style={{
        background: "#0D0D0D",
        color: "#FAF7F2",
        paddingTop: "10rem",
        paddingBottom: "4rem",
      }}
    >
      {/* Background Glow */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] opacity-[0.02] pointer-events-none"
        style={{
          background: "radial-gradient(circle at center, var(--champagne) 0%, transparent 70%)",
        }}
      />

      {/* CTA SECTION - REFINED SPACING */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        style={{ textAlign: "center", paddingInline: "1.5rem", marginBottom: "6rem" }}
      >
        <p
          style={{
            fontFamily: "Manrope, sans-serif",
            fontSize: "0.65rem",
            letterSpacing: "0.6em",
            textTransform: "uppercase",
            color: "var(--champagne)",
            marginBottom: "2rem",
          }}
        >
          — Begin Your Story —
        </p>
        <h2
          style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "clamp(3.5rem, 12vw, 9rem)",
            fontWeight: 300,
            lineHeight: 0.9,
            letterSpacing: "-0.04em",
            marginBottom: "4rem",
          }}
        >
          Let&apos;s Create
          <br />
          <span className="italic" style={{ color: "var(--champagne-light)" }}>Eternal Art</span>
        </h2>
        
        <Link 
          href="/contact" 
          className="btn-luxury btn-luxury-dark group"
          style={{ padding: "1.3rem 3.8rem", fontSize: "0.8rem" }}
        >
          <span>Book Your Date</span>
          <FiArrowRight className="ml-3 transition-transform group-hover:translate-x-2" style={{ color: "var(--champagne)" }} />
        </Link>
      </motion.div>

      {/* Grid Container with refined top padding */}
      <div className="container mx-auto px-6 md:px-16" style={{ borderTop: "1px solid rgba(201,169,110,0.1)", paddingTop: "4rem" }}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-12">
          
          {/* Brand Info */}
          <div className="flex flex-col gap-8">
            <Link href="/" className="inline-block">
              <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "2rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>Aanya Mehta</span>
            </Link>
            <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.85rem", lineHeight: 2, opacity: 0.5, maxWidth: "280px" }}>
              Luxury wedding & portrait photographer preserving the most sacred chapters of your life with cinematic elegance.
            </p>
            <div className="flex gap-4">
              {[
                { href: "#", icon: <FiInstagram size={18} /> },
                { href: "#", icon: <FaPinterestP size={18} /> },
                { href: "#", icon: <FaWhatsapp size={18} /> },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-10 h-10 border border-white/10 flex items-center justify-center transition-all hover:border-[var(--champagne)] hover:text-[var(--champagne)]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:pl-8">
            <h4 style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.6rem", letterSpacing: "0.4em", textTransform: "uppercase", color: "var(--champagne)", marginBottom: "2.5rem" }}>Navigate</h4>
            <ul className="flex flex-col gap-5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm opacity-50 hover:opacity-100 hover:text-[var(--champagne)] transition-all tracking-widest"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.6rem", letterSpacing: "0.4em", textTransform: "uppercase", color: "var(--champagne)", marginBottom: "2.5rem" }}>Services</h4>
            <ul className="flex flex-col gap-5">
              {["Weddings", "Engagements", "Portraits", "Editorials"].map((s) => (
                <li key={s} className="font-body text-sm opacity-50 tracking-widest">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Reach Out */}
          <div>
            <h4 style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.6rem", letterSpacing: "0.4em", textTransform: "uppercase", color: "var(--champagne)", marginBottom: "2.5rem" }}>Reach Out</h4>
            <div className="flex flex-col gap-6">
              <a href="mailto:hello@aanyamehta.com" className="flex items-center gap-4 opacity-50 hover:opacity-100 transition-all">
                <FiMail size={16} style={{ color: "var(--champagne)" }} />
                <span className="text-sm tracking-wider">hello@aanyamehta.com</span>
              </a>
              <a href="tel:+919876543210" className="flex items-center gap-4 opacity-50 hover:opacity-100 transition-all">
                <FaWhatsapp size={16} style={{ color: "var(--champagne)" }} />
                <span className="text-sm tracking-wider">+91 98765 43210</span>
              </a>
              <p className="flex items-start gap-4 opacity-50 mt-2">
                <FiMapPin size={16} style={{ color: "var(--champagne)", marginTop: "2px" }} />
                <span className="text-sm tracking-wider leading-relaxed">Studio 42, Marine Drive<br />Mumbai, MH 400020</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-32 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p style={{ fontFamily: "Manrope, sans-serif", fontSize: "0.6rem", letterSpacing: "0.2em", opacity: 0.3, textTransform: "uppercase" }}>
            &copy; {new Date().getFullYear()} Aanya Mehta Photography. All Rights Reserved.
          </p>
          <div className="flex gap-8 opacity-30 text-[0.6rem] tracking-[0.2em] uppercase">
            <Link href="#" className="hover:opacity-100 transition-opacity">Privacy</Link>
            <Link href="#" className="hover:opacity-100 transition-opacity">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FiMapPin({ size, style }: { size?: number, style?: React.CSSProperties }) {
  return (
    <svg 
      stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" 
      height={size || "1em"} width={size || "1em"} xmlns="http://www.w3.org/2000/svg" style={style}
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
      <circle cx="12" cy="10" r="3"></circle>
    </svg>
  );
}

