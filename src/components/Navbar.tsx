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
        <ul className="nav-links hidden md:flex">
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

        {/* Book CTA */}
        <Link
          href="/contact"
          className={`btn-luxury hidden md:inline-flex ${scrolled ? "" : "btn-luxury-dark"}`}
          style={{ padding: "0.6rem 1.5rem", fontSize: "0.65rem" }}
        >
          <span>Book a Session</span>
        </Link>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 cursor-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span
            className="block h-px w-7 transition-all duration-300"
            style={{
              background: scrolled ? "#1C1C1E" : "#FAF7F2",
              transform: menuOpen ? "rotate(45deg) translate(2px, 5px)" : "none",
            }}
          />
          <span
            className="block h-px w-5 transition-all duration-300"
            style={{
              background: scrolled ? "#1C1C1E" : "#FAF7F2",
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            className="block h-px w-7 transition-all duration-300"
            style={{
              background: scrolled ? "#1C1C1E" : "#FAF7F2",
              transform: menuOpen ? "rotate(-45deg) translate(2px, -5px)" : "none",
            }}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className="fixed inset-0 z-[999] transition-all duration-700 md:hidden flex flex-col items-center justify-center"
        style={{
          background: "#0D0D0D",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
          transform: menuOpen ? "translateY(0)" : "translateY(-10px)",
        }}
      >
        <ul className="flex flex-col items-center gap-8">
          {navLinks.map((link, i) => (
            <li
              key={link.href}
              style={{
                transition: `all 0.4s cubic-bezier(0.25,0.46,0.45,0.94) ${i * 0.06}s`,
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? "translateY(0)" : "translateY(20px)",
              }}
            >
              <Link
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily: "Cormorant Garamond, serif",
                  fontSize: "clamp(2rem, 8vw, 4rem)",
                  fontWeight: 300,
                  color: "#FAF7F2",
                  textDecoration: "none",
                  letterSpacing: "0.05em",
                }}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
