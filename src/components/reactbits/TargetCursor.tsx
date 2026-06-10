import { useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";

interface TargetCursorProps {
  targetSelector?: string;
  spinDuration?: number;
  hideDefaultCursor?: boolean;
}

/**
 * ReactBits "TargetCursor" (default settings). Custom cursor with four corner
 * brackets that lock onto any element carrying the `.cursor-target` class.
 * Sits behind cards (low z-index) per request and is disabled on touch devices.
 */
export default function TargetCursor({
  targetSelector = ".cursor-target",
  spinDuration = 2,
  hideDefaultCursor = true,
}: TargetCursorProps) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cornersRef = useRef<NodeListOf<HTMLDivElement> | null>(null);
  const spinTl = useRef<gsap.core.Timeline | null>(null);

  const constants = { borderWidth: 3, cornerSize: 12, parallaxStrength: 0.00005 };

  const moveCursor = useCallback((x: number, y: number) => {
    if (!cursorRef.current) return;
    gsap.to(cursorRef.current, {
      x,
      y,
      duration: 0.1,
      ease: "power3.out",
    });
  }, []);

  useEffect(() => {
    // Skip entirely on touch / coarse pointers.
    const isFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isFine || !cursorRef.current) return;

    const cursor = cursorRef.current;
    cornersRef.current = cursor.querySelectorAll<HTMLDivElement>(".target-cursor-corner");

    if (hideDefaultCursor) document.body.classList.add("has-target-cursor");

    let activeTarget: Element | null = null;
    let spinDir = 1;

    gsap.set(cursor, {
      xPercent: -50,
      yPercent: -50,
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    });

    const createSpin = () => {
      if (spinTl.current) spinTl.current.kill();
      spinTl.current = gsap
        .timeline({ repeat: -1 })
        .to(cursor, { rotation: "+=360", duration: spinDuration, ease: "none" });
    };
    createSpin();

    const moveHandler = (e: MouseEvent) => moveCursor(e.clientX, e.clientY);
    window.addEventListener("mousemove", moveHandler);

    const enterHandler = (e: MouseEvent) => {
      const target = (e.target as Element)?.closest(targetSelector);
      if (!target || activeTarget === target) return;
      activeTarget = target;

      if (spinTl.current) spinTl.current.pause();
      gsap.set(cursor, { rotation: 0 });

      const updateCorners = () => {
        const rect = target.getBoundingClientRect();
        const cursorRect = cursor.getBoundingClientRect();
        const cx = cursorRect.left + cursorRect.width / 2;
        const cy = cursorRect.top + cursorRect.height / 2;
        const corners = cornersRef.current;
        if (!corners) return;
        const { cornerSize } = constants;
        const positions = [
          { x: rect.left - cx - cornerSize, y: rect.top - cy - cornerSize },
          { x: rect.right - cx, y: rect.top - cy - cornerSize },
          { x: rect.right - cx, y: rect.bottom - cy },
          { x: rect.left - cx - cornerSize, y: rect.bottom - cy },
        ];
        corners.forEach((corner, i) => {
          gsap.to(corner, {
            x: positions[i].x,
            y: positions[i].y,
            duration: 0.2,
            ease: "power3.out",
          });
        });
      };
      updateCorners();

      const leaveHandler = () => {
        activeTarget = null;
        const corners = cornersRef.current;
        if (corners) {
          const { cornerSize } = constants;
          const d = cornerSize;
          const resets = [
            { x: -d, y: -d },
            { x: d - cornerSize, y: -d },
            { x: d - cornerSize, y: d - cornerSize },
            { x: -d, y: d - cornerSize },
          ];
          corners.forEach((corner, i) => {
            gsap.to(corner, {
              x: resets[i].x,
              y: resets[i].y,
              duration: 0.3,
              ease: "power3.out",
            });
          });
        }
        if (spinTl.current) spinTl.current.play();
        target.removeEventListener("mouseleave", leaveHandler);
      };
      target.addEventListener("mouseleave", leaveHandler);
    };
    window.addEventListener("mouseover", enterHandler);

    const clickDown = () => gsap.to(cursor, { scale: 0.85, duration: 0.15 });
    const clickUp = () => gsap.to(cursor, { scale: 1, duration: 0.2 });
    window.addEventListener("mousedown", clickDown);
    window.addEventListener("mouseup", clickUp);

    void spinDir;
    return () => {
      window.removeEventListener("mousemove", moveHandler);
      window.removeEventListener("mouseover", enterHandler);
      window.removeEventListener("mousedown", clickDown);
      window.removeEventListener("mouseup", clickUp);
      if (spinTl.current) spinTl.current.kill();
      document.body.classList.remove("has-target-cursor");
    };
  }, [moveCursor, spinDuration, targetSelector, hideDefaultCursor]);

  return (
    <div
      ref={cursorRef}
      className="target-cursor-wrapper pointer-events-none fixed left-0 top-0 z-[9999] mix-blend-difference"
      style={{ willChange: "transform" }}
    >
      <div
        className="target-cursor-dot absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
      />
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="target-cursor-corner absolute h-3 w-3"
          style={{
            borderStyle: "solid",
            borderColor: "#ffffff",
            // each corner shows two borders forming an L bracket
            borderWidth:
              i === 0
                ? "3px 0 0 3px"
                : i === 1
                ? "3px 3px 0 0"
                : i === 2
                ? "0 3px 3px 0"
                : "0 0 3px 3px",
            transform:
              i === 0
                ? "translate(-150%,-150%)"
                : i === 1
                ? "translate(50%,-150%)"
                : i === 2
                ? "translate(50%,50%)"
                : "translate(-150%,50%)",
          }}
        />
      ))}
    </div>
  );}
