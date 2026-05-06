"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`} role="navigation" aria-label="Main navigation">
        {/* Logo */}
        <Link href="/" className="nav-logo" aria-label="Aanya Mehta Photography - Home">
          Aanya Mehta
        </Link>

        {/* Desktop Links */}
        <ul className="nav-links nav-desktop-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`nav-link ${pathname === link.href ? "active" : ""}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Book CTA - Desktop */}
        <Link
          href="/contact"
          className={`btn-luxury nav-desktop-links ${scrolled ? "" : "btn-luxury-dark"}`}
          style={{ padding: "0.6rem 1.5rem", fontSize: "0.65rem" }}
        >
          <span>Book a Session</span>
        </Link>

        {/* Hamburger Toggle - Mobile */}
        <button
          className="nav-mobile-toggle flex flex-col gap-1.5 cursor-none z-[1001]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span
            className="block h-px w-7 transition-all duration-300"
            style={{
              background: menuOpen ? "#FAF7F2" : (scrolled ? "#1C1C1E" : "#FAF7F2"),
              transform: menuOpen ? "rotate(45deg) translate(2px, 5px)" : "none",
            }}
          />
          <span
            className="block h-px w-5 transition-all duration-300"
            style={{
              background: menuOpen ? "#FAF7F2" : (scrolled ? "#1C1C1E" : "#FAF7F2"),
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            className="block h-px w-7 transition-all duration-300"
            style={{
              background: menuOpen ? "#FAF7F2" : (scrolled ? "#1C1C1E" : "#FAF7F2"),
              transform: menuOpen ? "rotate(-45deg) translate(2px, -5px)" : "none",
            }}
          />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className="fixed inset-0 z-[999] transition-all duration-700 md:hidden flex flex-col justify-between"
        style={{
          background: "#0D0D0D",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
          transform: menuOpen ? "translateY(0)" : "translateY(-100%)",
        }}
      >
        {/* Grain Overlay for Menu */}
        <div className="grain-overlay opacity-[0.05]" aria-hidden="true" />
        
        <div className="flex flex-col items-center justify-center flex-1">
          <ul className="flex flex-col items-center gap-8 px-6">
            <p className="font-body text-[0.6rem] tracking-[0.4em] uppercase text-[var(--champagne)] mb-4 opacity-50">Menu</p>
            {navLinks.map((link, i) => (
              <li
                key={link.href}
                style={{
                  transition: `all 0.6s cubic-bezier(0.25,0.46,0.45,0.94) ${0.3 + i * 0.1}s`,
                  opacity: menuOpen ? 1 : 0,
                  transform: menuOpen ? "translateY(0)" : "translateY(40px)",
                }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-serif block"
                  style={{
                    fontSize: "clamp(2.5rem, 10vw, 4rem)",
                    fontWeight: 300,
                    color: pathname === link.href ? "var(--champagne)" : "#FAF7F2",
                    textDecoration: "none",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {pathname === link.href && <span className="mr-4 italic opacity-50 font-serif">✦</span>}
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Menu Footer */}
        <div 
          className="p-12 border-t border-white/5 flex flex-col items-center gap-8"
          style={{
            transition: "all 0.6s cubic-bezier(0.25,0.46,0.45,0.94) 0.8s",
            opacity: menuOpen ? 1 : 0,
            transform: menuOpen ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <div className="flex gap-8">
            <a href="#" className="font-body text-[0.65rem] tracking-widest uppercase opacity-50 hover:opacity-100 transition-opacity">Instagram</a>
            <a href="#" className="font-body text-[0.65rem] tracking-widest uppercase opacity-50 hover:opacity-100 transition-opacity">Pinterest</a>
            <a href="#" className="font-body text-[0.65rem] tracking-widest uppercase opacity-50 hover:opacity-100 transition-opacity">WhatsApp</a>
          </div>
          <p className="font-body text-[0.55rem] tracking-[0.2em] uppercase opacity-30">
            Based in Mumbai &bull; Available Worldwide
          </p>
        </div>
      </div>
    </>
  );
}
