"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function LoadingScreen() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!overlayRef.current) return;

    const tl = gsap.timeline();

    // Count up animation
    tl.to(progressRef.current, {
      scaleX: 1,
      duration: 1.8,
      ease: "power2.inOut",
    })
    .to(textRef.current, {
      opacity: 0,
      y: -20,
      duration: 0.5,
      ease: "power2.in",
    })
    .to(overlayRef.current, {
      yPercent: -100,
      duration: 1,
      ease: "power4.inOut",
      onComplete: () => setIsLoading(false),
    });

    return () => {
      tl.kill();
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div ref={overlayRef} className="loading-screen">
      <div ref={textRef} className="flex flex-col items-center gap-4">
        <div className="loading-logo">Aanya Mehta</div>
        <div
          style={{
            fontFamily: "Manrope, sans-serif",
            fontSize: "0.65rem",
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            color: "rgba(201,169,110,0.7)",
          }}
        >
          Photography &amp; Cinema
        </div>
      </div>
      <div
        className="loading-progress"
        ref={progressRef}
        style={{ width: "100%", transform: "scaleX(0)" }}
      />
    </div>
  );
}
