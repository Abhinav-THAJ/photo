"use client";

import { FiInstagram } from "react-icons/fi";
import { FaPinterestP, FaWhatsapp } from "react-icons/fa";

export default function FloatingDock() {
  return (
    <div className="floating-dock" aria-label="Social links">
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow on Instagram"
      >
        <FiInstagram size={17} />
      </a>
      <a
        href="https://pinterest.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow on Pinterest"
      >
        <FaPinterestP size={17} />
      </a>
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp size={17} />
      </a>
      <div
        style={{
          width: "1px",
          height: "40px",
          background: "linear-gradient(to bottom, rgba(201,169,110,0.5), transparent)",
          margin: "0 auto",
        }}
      />
    </div>
  );
}
