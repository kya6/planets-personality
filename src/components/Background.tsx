import { useEffect, useRef } from "react";
import Particles from "./reactbits/Particles";

/**
 * Layered space backdrop:
 *  - the 2k milky-way image that gently parallax-shifts as the mouse moves
 *  - the ReactBits Particles field on top (default settings), behind all content
 */
export default function Background() {
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isFine) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2; // -1..1
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        if (imgRef.current) {
          imgRef.current.style.transform = `scale(1.12) translate(${
            -x * 18
          }px, ${-y * 18}px)`;
        }
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05060f]">
      <div
        ref={imgRef}
        className="absolute inset-0 bg-cover bg-center transition-transform duration-300 ease-out will-change-transform"
        style={{
          backgroundImage: "url('/textures/2k_stars_milky_way.jpg')",
          transform: "scale(1.12)",
          opacity: 0.85,
        }}
      />
      {/* vignette so foreground text stays readable */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 40%, rgba(5,6,15,0) 0%, rgba(5,6,15,0.55) 70%, rgba(5,6,15,0.9) 100%)",
        }}
      />
      <div className="absolute inset-0">
        <Particles moveParticlesOnHover alphaParticles particleCount={220} />
      </div>
    </div>
  );
}
